import { chromium } from "playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
import sharp from "sharp";
const origin = "http://127.0.0.1:4173",
  out = "../revisao-v2";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const results = [],
  errors = [];
const routes = [
  ["/", "principal"],
  ["/trabalhos", "trabalhos"],
  ["/sobre", "sobre"],
];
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
async function open(route, width = 1440, height = 900) {
  const context = await browser.newContext({
    viewport: { width, height },
    hasTouch: width < 600,
    isMobile: width < 600,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(origin + route, { waitUntil: "networkidle" });
  if (await page.getByRole("button", { name: "Recusar", exact: true }).count())
    await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await page.mouse.move(0, 0);
  return page;
}
async function value(page, text) {
  await page.locator("#lead-input").fill(text);
  await page.locator("#lead-input").press("Enter");
}
async function choice(page, text) {
  await page.getByRole("button", { name: text, exact: true }).click();
  await page.waitForTimeout(250);
}
async function capture(page, name) {
  await page.waitForTimeout(450);
  await page.screenshot({ path: out + "/" + name, animations: "disabled" });
}
async function whole(page, name) {
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((x) => {
        x.loading = "eager";
        return x.decode();
      }),
    );
  });
  await page.evaluate(() => {
    document.querySelectorAll(".reveal").forEach((x) => {
      x.style.animation = "none";
      x.style.opacity = "1";
      x.style.transform = "none";
    });
    document.activeElement?.blur();
    scrollTo({ top: 0, behavior: "instant" });
  });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  await page.screenshot({
    path: out + "/" + name,
    fullPage: true,
    type: "jpeg",
    quality: 85,
    animations: "disabled",
  });
}
await check(
  "Foto: JPG real 640×640 com canais neutros, sem placeholder",
  async () => {
    const data = await fs.readFile("public/images/leandro.jpg");
    const meta = await sharp(data).metadata();
    assert.equal(meta.format, "jpeg");
    assert.equal(meta.width, 640);
    assert.equal(meta.height, 640);
    const { data: pixels } = await sharp(data)
      .toColourspace("srgb")
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    let delta = 0;
    for (let i = 0; i < pixels.length; i += 3)
      delta = Math.max(
        delta,
        Math.abs(pixels[i] - pixels[i + 1]),
        Math.abs(pixels[i + 1] - pixels[i + 2]),
      );
    assert.equal(delta, 0);
    await fs.writeFile(
      out + "/foto-verificacao.json",
      JSON.stringify(
        {
          format: meta.format,
          width: meta.width,
          height: meta.height,
          bytes: data.length,
          maxChannelDifference: delta,
          processing:
            "Conversão determinística para cinza; sem alteração de características.",
        },
        null,
        2,
      ),
    );
  },
);
const dimensions = [];
for (const [width, height] of [
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
]) {
  for (const [route, name] of routes) {
    await check(
      `${route} em ${width}px: estrutura, imagem, formulário único e captura completa`,
      async () => {
        const page = await open(route, width, height);
        const metrics = await page.evaluate(() => ({
          width: innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          duplicateIds: [...document.querySelectorAll("[id]")]
            .map((x) => x.id)
            .filter((id, i, all) => all.indexOf(id) !== i),
        }));
        assert(metrics.scrollWidth <= metrics.width);
        assert.deepEqual(metrics.duplicateIds, []);
        assert.equal(await page.locator("h1").count(), 1);
        assert.equal(await page.locator(".lead-form").count(), route === "/" ? 1 : 0);
        const nav = await page
          .locator(width < 900 ? ".desktop-nav a" : ".desktop-nav a")
          .evaluateAll((xs) =>
            xs.map((x) => [x.textContent.trim(), x.getAttribute("href")]),
          );
        assert.deepEqual(
          nav.map((x) => x[0]),
          ["Trabalhos", "Sobre", "Preços", "Dúvidas", "Contato"],
        );
        assert.equal(nav[0][1], "/trabalhos");
        assert.equal(nav[1][1], "/sobre");
        assert.equal(nav[4][1], route === "/" ? "#contato" : "/#contato");
        if (route === "/") {
          assert.equal(await page.locator("main>.delivery-summary").count(), 1);
          assert.equal(await page.locator("main>.how-it-works").count(), 1);
          assert.equal(await page.locator(".process-step").count(), 3);
          assert.equal(await page.locator(".service-grid article").count(), 3);
          assert.equal(await page.locator(".service-grid li").count(), 9);
          assert.equal(await page.locator("#sobre").count(), 0);
          assert(!(await page.locator("main").innerText()).includes("Prazer, eu sou o Leandro"));
          assert(!(await page.locator("main").innerText()).includes("Conheça o que já está no ar"));
          assert.equal(
            await page
              .locator("main>.services,main>.deliverables,main>.process")
              .count(),
            0,
          );
          assert.equal(
            await page.locator(".hero .portrait img").getAttribute("alt"),
            "Leandro Rosa, da Tessura",
          );
          assert.equal(await page.locator(".portrait img").count(), 1);
          assert.equal(
            await page
              .locator(".hero .portrait img")
              .evaluate((x) => getComputedStyle(x).filter),
            "grayscale(1)",
          );
          assert(
            (await page.locator(".hero-actions").boundingBox()).y +
              (await page.locator(".hero-actions").boundingBox()).height <
              height,
          );
        }
        if (route === "/trabalhos") {
          assert.equal(await page.locator(".project-item").count(), 4);
          assert.equal(await page.locator(".work-detail").count(), 4);
          assert.equal(await page.locator(".work-detail-media figure").count(), 12);
          assert.equal(await page.locator(".live-site-link").count(), 4);
          for (const id of [
            "sitio-paraiso",
            "addsky",
            "nos-trinks",
            "salao-jose-leal",
          ])
            assert.equal(await page.locator("#detalhe-" + id).count(), 1);
          await page.locator(".project-card").first().hover();
          await page.waitForTimeout(1100);
          if (width === 1440) await capture(page, "trabalhos-camada-1440.png");
          await page.mouse.move(0, 0);
        }
        if (route === "/sobre") {
          assert.equal(await page.locator(".about-symbol").count(), 1);
          assert.equal(
            await page.locator(".about-symbol h2").innerText(),
            "Por que uma impressão digital",
          );
          assert.equal(
            await page.locator(".about-symbol img").getAttribute("src"),
            "/images/avatar-tessura.png",
          );
          assert.equal(
            (await page.locator(".about-symbol p").innerText())
              .split(/[.!?]+/)
              .filter((s) => s.trim()).length,
            3,
          );
          assert.equal(await page.locator(".portrait-circle img").count(), 1);
          assert.equal(await page.locator(".about-principles li").count(), 3);
          assert.equal(await page.locator(".about-approach p").count(), 4);
          assert.equal(await page.locator(".about-service-grid article").count(), 4);
          assert.equal(
            await page.locator(".portrait-circle img").getAttribute("src"),
            "/images/leandro.jpg",
          );
        } else {
          assert.equal(await page.locator(".about-symbol").count(), 0);
        }
        if (width === 390 || width === 1440) {
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          await capture(page, `${name}-abertura-${width}.png`);
          await whole(page, `${name}-completa-${width}.jpg`);
        }
        dimensions.push({ route, ...metrics });
        await page.context().close();
      },
    );
  }
}
await check(
  "Página principal mais curta que a versão anterior, sem os três blocos antigos",
  async () => {
    const before = JSON.parse(
      await fs.readFile("tests/fixtures/v1-layout.json", "utf8"),
    );
    const comparisons = [];
    for (const width of [390, 1440]) {
      const now = dimensions.find((x) => x.route === "/" && x.width === width);
      assert(now.height < before[width].height);
      comparisons.push({
        width,
        before: before[width].height,
        after: now.height,
        reduction: before[width].height - now.height,
      });
    }
    await fs.writeFile(
      out + "/comparacao-altura.json",
      JSON.stringify(comparisons, null, 2),
    );
  },
);
for (const [route, name] of routes.filter(([route]) => route === "/")) {
  for (const [width, height] of [
    [390, 844],
    [1440, 900],
  ])
    await check(
      `Formulário completo em ${route} / ${width}px: três caminhos e WhatsApp exato`,
      async () => {
        const page = await open(route, width, height);
        await page.locator(".lead-form").scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        assert.equal(await page.locator(".whatsapp-fixed").count(), 0);
        for (const text of ["Ana", "Espaço Jardim", "Belém, Pará"])
          await value(page, text);
        await choice(page, "Página única, R$ 997");
        await choice(page, "Só tenho Instagram");
        await choice(page, "Sim, quero ver a demonstração");
        await page
          .getByRole("heading", { name: "Tudo pronto, Ana.", exact: true })
          .waitFor();
        const href = await page.locator(".send-whatsapp").getAttribute("href");
        const url = new URL(href);
        assert.equal(url.pathname, "/5547991557148");
        const expected =
          "Oi Leandro, meu nome é Ana.\nMeu negócio é Espaço Jardim, de Belém, Pará.\nProcuro: Página única, R$ 997.\nHoje meu negócio está assim: Só tenho Instagram.\nSobre o investimento: Sim, quero ver a demonstração.\nVim pelo site tessura.com.br e quero conversar sobre meu site.";
        assert.equal(url.searchParams.get("text"), expected);
        await page.waitForTimeout(400);
        await page
          .locator(".lead-form")
          .screenshot({
            path: out + `/${name}-form-resumo-${width}.png`,
            animations: "disabled",
          });
        await page
          .getByRole("button", { name: "← Voltar", exact: true })
          .click();
        await choice(page, "Quero conversar antes de decidir");
        assert(
          (await page.locator(".summary-panel").innerText()).includes(
            "Quero conversar antes de decidir",
          ),
        );
        await page
          .getByRole("button", { name: "← Voltar", exact: true })
          .click();
        await choice(page, "Ainda não é meu momento");
        await page
          .getByRole("heading", {
            name: "Obrigado pela conversa, Ana.",
            exact: true,
          })
          .waitFor();
        assert.equal(await page.locator(".send-whatsapp").count(), 0);
        await page.waitForTimeout(400);
        await page
          .locator(".lead-form")
          .screenshot({
            path: out + `/${name}-form-encerramento-${width}.png`,
            animations: "disabled",
          });
        await page.context().close();
      },
    );
}
await check(
  "Escolha de preço preservada ao voltar de Sobre e Trabalhos para o formulário",
  async () => {
    const page = await open("/");
    await page
      .getByRole("button", { name: "Quero o institucional", exact: true })
      .click();
    assert.equal(
      new URL(page.url()).searchParams.get("opcao"),
      "institucional",
    );
    assert.equal(
      await page.locator(".desktop-nav a").nth(1).getAttribute("href"),
      "/sobre?opcao=institucional",
    );
    await page.locator(".desktop-nav a").nth(1).click();
    await page.waitForURL("**/sobre?opcao=institucional");
    await page.locator(".desktop-nav .nav-contact").click();
    await page.waitForURL("**/?opcao=institucional#contato");
    for (const text of ["Ana", "Espaço Jardim", "Belém, Pará"])
      await value(page, text);
    await page
      .getByRole("heading", {
        name: "Hoje, como está seu negócio na internet?",
        exact: true,
      })
      .waitFor();
    await page.getByRole("button", { name: "← Voltar", exact: true }).click();
    assert.equal(
      await page
        .getByRole("button", {
          name: "Site institucional, R$ 1.997",
          exact: true,
        })
        .getAttribute("aria-pressed"),
      "true",
    );
    await page.locator(".desktop-nav a").first().click();
    await page.waitForURL("**/trabalhos?opcao=institucional");
    await page.locator(".desktop-nav .nav-contact").click();
    await page.waitForURL("**/?opcao=institucional#contato");
    for (const text of ["Ana", "Espaço Jardim", "Belém, Pará"])
      await value(page, text);
    await page
      .getByRole("heading", {
        name: "Hoje, como está seu negócio na internet?",
        exact: true,
      })
      .waitFor();
    await page.getByRole("button", { name: "← Voltar", exact: true }).click();
    assert.equal(
      await page
        .getByRole("button", {
          name: "Site institucional, R$ 1.997",
          exact: true,
        })
        .getAttribute("aria-pressed"),
      "true",
    );
    await page.context().close();
  },
);
await check(
  "Menu móvel: cinco destinos corretos e contato na página principal",
  async () => {
    const page = await open("/sobre", 390, 844);
    await page.getByRole("button", { name: "Abrir menu" }).tap();
    const links = await page
      .locator(".mobile-menu nav a")
      .evaluateAll((xs) => xs.map((x) => x.getAttribute("href")));
    assert.deepEqual(links, [
      "/trabalhos",
      "/sobre",
      "/#precos",
      "/#duvidas",
      "/#contato",
    ]);
    await capture(page, "menu-sobre-390.png");
    await page.locator(".mobile-menu nav a").last().tap();
    assert.equal(await page.locator(".mobile-menu").count(), 0);
    await page.waitForTimeout(600);
    assert(page.url().endsWith("/#contato"));
    await page.context().close();
  },
);
await check(
  "Cinco rotas diretas: recarga, HTML sem JS, canonical, OG e sitemap",
  async () => {
    const page = await open("/");
    const titles = {
      "/": "Leandro, da Tessura | Sites para negócios locais",
      "/trabalhos": "Trabalhos entregues | Leandro, da Tessura",
      "/sobre": "Sobre o Leandro | Tessura",
      "/privacidade": "Privacidade | Leandro, da Tessura",
      "/cookies": "Cookies | Leandro, da Tessura",
    };
    for (const [route, title] of Object.entries(titles)) {
      const response = await page.goto(origin + route, {
        waitUntil: "networkidle",
      });
      assert.equal(response.status(), 200);
      await page.reload({ waitUntil: "networkidle" });
      assert.equal(await page.title(), title);
      assert.equal(
        await page.locator("link[rel=canonical]").getAttribute("href"),
        "https://tessura.com.br" + route,
      );
      assert.equal(
        await page.locator('meta[property="og:url"]').getAttribute("content"),
        "https://tessura.com.br" + route,
      );
      assert.equal(
        await page.locator('meta[property="og:title"]').getAttribute("content"),
        title,
      );
      assert.equal(
        await page.locator('meta[property="og:image"]').getAttribute("content"),
        "https://tessura.com.br/images/og-tessura-v2.jpg",
      );
      assert(
        (await page.locator("meta[name=description]").getAttribute("content"))
          .length > 50,
      );
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(
        await page.locator('img[src*="leandro"][alt*="reservado"]').count(),
        0,
      );
    }
    const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
    assert.equal((sitemap.match(/<url>/g) || []).length, 5);
    for (const route of Object.keys(titles))
      assert(
        sitemap.includes("<loc>https://tessura.com.br" + route + "</loc>"),
      );
    const noJS = await browser.newContext({ javaScriptEnabled: false });
    for (const route of ["/trabalhos", "/sobre"]) {
      const p = await noJS.newPage();
      await p.goto(origin + route);
      assert.equal(await p.locator("h1").count(), 1);
      assert(
        (await p.locator("main").innerText()).includes(
          route === "/trabalhos" ? "Trabalhos entregues" : "Prazer, eu sou o Leandro",
        ),
      );
      await p.close();
    }
    await noJS.close();
    await page.context().close();
  },
);
await check("Nenhum erro JavaScript nas novas rotas", async () =>
  assert.deepEqual(errors, []),
);
await browser.close();
await fs.writeFile(
  out + "/arquitetura-testes.json",
  JSON.stringify(
    { at: new Date().toISOString(), results, dimensions, errors },
    null,
    2,
  ),
);
if (results.some((x) => x.result === "FAIL")) process.exitCode = 1;
