import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const origin = "http://127.0.0.1:4173",
  dir = "../revisao-v2";
await fs.mkdir(dir, { recursive: true });
const b = await chromium.launch({ channel: "msedge", headless: true });
const results = [],
  errors = [];
let page;
async function shot(options) {
  await page.waitForTimeout(400);
  return page.screenshot({ ...options, animations: "disabled" });
}
async function check(name, fn) {
  try {
    await fn();
    results.push({ name, result: "PASS" });
    console.log("PASS", name);
  } catch (e) {
    results.push({ name, result: "FAIL", error: String(e) });
    console.log("FAIL", name, String(e));
  }
}
async function fresh(opts = {}) {
  if (page) await page.context().close();
  const context = await b.newContext({
    viewport: { width: 1440, height: 900 },
    ...opts,
  });
  page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(origin, { waitUntil: "networkidle" });
  return page;
}
async function dismiss() {
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
}
async function textAnswer(name, value) {
  await page.getByRole("heading", { name, exact: true }).waitFor();
  await page.locator("#lead-input").fill(value);
  await page.locator("#lead-input").press("Enter");
}
async function basics() {
  await textAnswer("Qual é o seu nome?", "Ana");
  await textAnswer("Qual é o nome do seu negócio?", "Espaço Jardim");
  await textAnswer("De qual cidade você é?", "Belém, Pará");
}
async function option(value) {
  await page.getByRole("button", { name: value, exact: true }).click();
  await page.waitForTimeout(240);
}
await check(
  "Consentimento: nenhuma medição antes do aceite; recusa persistida",
  async () => {
    await fresh();
    const external = await page.evaluate(() =>
      [...document.scripts]
        .filter((x) => x.src && !x.src.startsWith(location.origin))
        .map((x) => x.src),
    );
    assert.deepEqual(external, []);
    await dismiss();
    assert.equal(
      await page.evaluate(() => localStorage.getItem("tessura-consent")),
      "rejected",
    );
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator(".cookie-banner").count(), 0);
    assert.equal(await page.locator("#ga-script,#meta-script").count(), 0);
  },
);
await check(
  "Aceite e alteração de preferência sem identificadores",
  async () => {
    await fresh();
    await page.getByRole("button", { name: "Aceitar", exact: true }).click();
    assert.equal(
      await page.evaluate(() => localStorage.getItem("tessura-consent")),
      "accepted",
    );
    assert.equal(await page.locator("#ga-script,#meta-script").count(), 0);
    await page.getByRole("button", { name: "Preferências de cookies" }).click();
    await dismiss();
    assert.equal(
      await page.evaluate(() => localStorage.getItem("tessura-consent")),
      "rejected",
    );
  },
);
await check(
  "Todas as âncoras e links possuem destino; apenas quatro projetos",
  async () => {
    await fresh();
    await dismiss();
    assert.equal(await page.locator(".project-item").count(), 4);
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll("a[href]")]
        .map((x) => x.getAttribute("href"))
        .filter(
          (x) => x.startsWith("#") && !document.getElementById(x.slice(1)),
        ),
    );
    assert.deepEqual(bad, []);
    const all = await page
      .locator("a[href]")
      .evaluateAll((xs) => xs.map((x) => x.getAttribute("href")));
    assert(all.every((x) => !x.includes("undefined") && x !== "#"));
    assert.equal(await page.locator("h1").count(), 1);
  },
);
await check("Todas as imagens locais carregam, inclusive galeria", async () => {
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((x) => {
        x.loading = "eager";
        return x.decode();
      }),
    );
  });
  assert.deepEqual(
    await page.evaluate(() =>
      [...document.images]
        .filter(
          (x) =>
            !x.complete ||
            !x.naturalWidth ||
            !x.src.startsWith(location.origin),
        )
        .map((x) => x.src),
    ),
    [],
  );
});
await check(
  "Hover, galeria, foco preso, próximo projeto e Esc com retorno de foco",
  async () => {
    await page.locator(".project-card").first().hover();
    await page.waitForTimeout(1100);
    assert.equal(
      await page
        .locator(".project-overlay")
        .first()
        .evaluate((x) => getComputedStyle(x).opacity),
      "1",
    );
    await shot({ path: dir + "/card-revelado-1440.png" });
    const open = page.getByRole("button", {
      name: "Ver projeto Sítio Paraíso",
      exact: true,
    });
    await open.click();
    await page.getByRole("dialog", { name: "Sítio Paraíso" }).waitFor();
    assert.equal(await page.locator(".whatsapp-fixed").count(), 0);
    assert.equal(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    assert.equal(await page.locator("main").evaluate((x) => x.inert), true);
    await shot({ path: dir + "/galeria-1440.png" });
    await page.keyboard.press("Shift+Tab");
    assert(
      await page.evaluate(() =>
        document.querySelector(".gallery").contains(document.activeElement),
      ),
    );
    await page.getByRole("button", { name: "Próximo trabalho" }).click();
    await page.getByRole("dialog", { name: "Addsky" }).waitFor();
    assert.equal(await page.locator(".gallery-content>a").count(), 0);
    assert.equal(
      await page.locator(".gallery-end a").getAttribute("target"),
      "_blank",
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.locator(".gallery").count(), 0);
    assert.equal(
      await page.evaluate(() =>
        document.activeElement?.getAttribute("aria-label"),
      ),
      "Ver projeto Sítio Paraíso",
    );
    assert.equal(await page.evaluate(() => document.body.style.overflow), "");
  },
);
await check(
  "FAQ abre uma resposta por vez e fecha pelo mesmo botão",
  async () => {
    const qs = page.locator(".faq-item button");
    await qs.nth(0).click();
    assert.equal(await qs.nth(0).getAttribute("aria-expanded"), "true");
    await qs.nth(1).click();
    assert.equal(await qs.nth(0).getAttribute("aria-expanded"), "false");
    assert.equal(await qs.nth(1).getAttribute("aria-expanded"), "true");
    await shot({ path: dir + "/duvida-aberta-1440.png" });
    await qs.nth(1).click();
    assert.equal(await qs.nth(1).getAttribute("aria-expanded"), "false");
  },
);
await check(
  "Formulário: vazio bloqueado, teclado, voltar preserva resposta",
  async () => {
    await page.locator("#contato").scrollIntoViewIfNeeded();
    assert.equal(
      await page
        .getByRole("button", { name: "Continuar", exact: true })
        .isDisabled(),
      true,
    );
    await page.locator("#lead-input").fill("Ana");
    await page.locator("#lead-input").press("Enter");
    await page
      .getByRole("heading", {
        name: "Qual é o nome do seu negócio?",
        exact: true,
      })
      .waitFor();
    await shot({ path: dir + "/formulario-pergunta-2-1440.png" });
    await page.getByRole("button", { name: "← Voltar", exact: true }).click();
    assert.equal(await page.locator("#lead-input").inputValue(), "Ana");
  },
);
await check(
  "Preço pré-seleciona e pula pergunta já respondida nos quatro botões",
  async () => {
    for (const [button, label] of [
      ["Quero a página única", "Página única, R$ 997"],
      ["Quero o institucional", "Site institucional, R$ 1.997"],
      ["Quero vender pelo site", "Ecommerce, a partir de R$ 2.997"],
      ["Me ajuda a escolher", "Não sei, me ajuda a escolher"],
    ]) {
      await fresh();
      await dismiss();
      await page.getByRole("button", { name: button, exact: true }).click();
      await basics();
      await page
        .getByRole("heading", {
          name: "Hoje, como está seu negócio na internet?",
          exact: true,
        })
        .waitFor();
      await page.getByRole("button", { name: "← Voltar", exact: true }).click();
      assert.equal(
        await page
          .getByRole("button", { name: label, exact: true })
          .getAttribute("aria-pressed"),
        "true",
      );
    }
  },
);
await check(
  "Caminho demonstração: resumo e texto WhatsApp decodificado exato sem envio",
  async () => {
    await fresh();
    await dismiss();
    await page.locator("#contato").scrollIntoViewIfNeeded();
    await basics();
    await option("Página única, R$ 997");
    await option("Só tenho Instagram");
    await shot({ path: dir + "/formulario-investimento-1440.png" });
    await option("Sim, quero ver a demonstração");
    await page
      .getByRole("heading", { name: "Tudo pronto, Ana.", exact: true })
      .waitFor();
    const href = await page
      .getByRole("link", {
        name: "Enviar para o WhatsApp do Leandro",
        exact: true,
      })
      .getAttribute("href");
    const u = new URL(href);
    assert.equal(u.pathname, "/5547991557148");
    const expected =
      "Oi Leandro, meu nome é Ana.\nMeu negócio é Espaço Jardim, de Belém, Pará.\nProcuro: Página única, R$ 997.\nHoje meu negócio está assim: Só tenho Instagram.\nSobre o investimento: Sim, quero ver a demonstração.\nVim pelo site tessura.com.br e quero conversar sobre meu site.";
    assert.equal(u.searchParams.get("text"), expected);
    await fs.writeFile(
      dir + "/mensagem-conferida.txt",
      u.searchParams.get("text"),
    );
    await shot({ path: dir + "/formulario-resumo-1440.png" });
    await page.context().route("https://wa.me/**", (r) =>
      r.fulfill({
        body: "Destino interceptado pelo teste. Nenhuma mensagem enviada.",
      }),
    );
    const popupPromise = page.waitForEvent("popup");
    await page
      .getByRole("link", {
        name: "Enviar para o WhatsApp do Leandro",
        exact: true,
      })
      .click();
    const popup = await popupPromise;
    await popup.close();
  },
);
await check("Caminhos conversar e ainda não é meu momento", async () => {
  await page.getByRole("button", { name: "← Voltar", exact: true }).click();
  await option("Quero conversar antes de decidir");
  assert(
    (await page.locator(".summary-panel").innerText()).includes(
      "Quero conversar antes de decidir",
    ),
  );
  await page.getByRole("button", { name: "← Voltar", exact: true }).click();
  await option("Ainda não é meu momento");
  await page
    .getByRole("heading", { name: "Obrigado pela conversa, Ana.", exact: true })
    .waitFor();
  assert.equal(await page.locator(".send-whatsapp").count(), 0);
  assert.equal(
    await page
      .getByRole("link", { name: "Acompanhar tessura.studio" })
      .getAttribute("href"),
    "https://instagram.com/tessura.studio",
  );
  await shot({ path: dir + "/formulario-encerramento-1440.png" });
  await page
    .getByRole("button", { name: "Quero mudar minha resposta" })
    .click();
  await page
    .getByRole("heading", {
      name: "Você viu o investimento. Faz sentido para você agora?",
      exact: true,
    })
    .waitFor();
});
await check(
  "Celular: menu, Esc, destino, primeiro toque, segundo toque e galeria",
  async () => {
    await fresh({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    await dismiss();
    await page.getByRole("button", { name: "Abrir menu" }).tap();
    await page.getByRole("dialog", { name: "Menu de navegação" }).waitFor();
    assert.equal(await page.locator(".whatsapp-fixed").count(), 0);
    await shot({ path: dir + "/menu-390.png" });
    await page.keyboard.press("Escape");
    assert.equal(
      await page
        .getByRole("button", { name: "Abrir menu" })
        .evaluate((x) => x === document.activeElement),
      true,
    );
    await page.getByRole("button", { name: "Abrir menu" }).tap();
    await page.locator(".mobile-menu nav a").first().tap();
    assert.equal(await page.locator(".mobile-menu").count(), 0);
    await page.waitForTimeout(700);
    assert.equal(await page.locator(".project-card.is-revealed").count(), 0);
    await page.locator(".project-card").first().tap();
    assert.equal(await page.locator(".project-card.is-revealed").count(), 1);
    await page.waitForTimeout(1050);
    await shot({ path: dir + "/card-revelado-390.png" });
    await page
      .getByRole("button", { name: "Ver projeto Sítio Paraíso", exact: true })
      .tap();
    await page.getByRole("dialog", { name: "Sítio Paraíso" }).waitFor();
    await shot({ path: dir + "/galeria-390.png" });
    await page.locator(".gallery-back").tap();
    assert.equal(await page.locator(".gallery").count(), 0);
  },
);
await check(
  "Movimento reduzido: sem rede, zoom, inclinação ou transições",
  async () => {
    await fresh({ reducedMotion: "reduce" });
    await dismiss();
    assert.equal(
      await page
        .locator(".network")
        .evaluate((x) => getComputedStyle(x).display),
      "none",
    );
    await page.locator(".project-card").first().hover();
    assert.equal(
      await page
        .locator(".project-card>img")
        .first()
        .evaluate((x) => getComputedStyle(x).transform),
      "none",
    );
    assert.equal(
      await page
        .locator(".project-card")
        .first()
        .evaluate((x) => getComputedStyle(x).transform),
      "none",
    );
  },
);
await check(
  "Rotas diretas, 404 real, metadados, arquivos de imagem e HTML sem JavaScript",
  async () => {
    for (const route of [
      "/",
      "/privacidade/",
      "/cookies/",
      "/pagina-inexistente",
    ]) {
      const res = await page.goto(origin + route, { waitUntil: "networkidle" });
      assert.equal(res.status(), route === "/pagina-inexistente" ? 404 : 200);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(
        await page.locator("link[rel=canonical]").getAttribute("href"),
        "https://www.tessura.com.br" +
          (route === "/pagina-inexistente"
            ? "/404"
            : route.replace(/\/$/, "") || "/"),
      );
      assert.equal(
        await page.locator("meta[name=robots]").getAttribute("content"),
        "noindex, nofollow",
      );
      if (route !== "/")
        await shot({
          path:
            dir +
            "/" +
            (route.includes("inexistente") ? "404" : route.split("/")[1]) +
            "-1440.png",
        });
    }
    const html = await (await fetch(origin)).text();
    assert(html.includes("Eu monto o site do seu negócio."));
    assert(html.includes("Trabalhos entregues."));
    const ld = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1],
    );
    assert.equal(ld.telephone, "+5547991557148");
    assert.equal(ld.hasOfferCatalog.itemListElement.length, 3);
    for (const asset of [
      "/images/og-tessura.jpg",
      "/favicon-32.png",
      "/images/projects/addsky-card.jpg",
    ]) {
      const r = await fetch(origin + asset);
      assert.equal(r.status, 200);
      assert(r.headers.get("content-type").startsWith("image/"));
    }
    assert.equal((await fetch(origin + "/images/ausente.jpg")).status, 404);
    const context = await b.newContext({ javaScriptEnabled: false });
    const p = await context.newPage();
    await p.goto(origin);
    assert.equal(await p.locator("h1").count(), 1);
    assert.equal(await p.locator(".project-item").count(), 4);
    await context.close();
  },
);
await check("Nenhum erro JavaScript no navegador", async () =>
  assert.deepEqual(errors, []),
);
await b.close();
await fs.writeFile(
  dir + "/resultados-testes.json",
  JSON.stringify({ at: new Date().toISOString(), results, errors }, null, 2),
);
if (results.some((x) => x.result === "FAIL")) process.exitCode = 1;
