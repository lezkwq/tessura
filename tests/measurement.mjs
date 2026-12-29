import { build } from "vite";
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
process.env.VITE_GA_ID = "G-TEST123";
process.env.VITE_META_PIXEL_ID = "1234567890";
await build({
  build: { outDir: "work/measurement-build", emptyOutDir: true },
  logLevel: "warn",
});
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: "4174", DIST_ROOT: "work/measurement-build" },
  stdio: "pipe",
  windowsHide: true,
});
await new Promise((resolve, reject) => {
  server.stdout.once("data", resolve);
  server.once("error", reject);
});
const browser = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
const calls = [];
await ctx.route(
  /https:\/\/(www\.googletagmanager\.com|connect\.facebook\.net)\/.*/,
  async (route) => {
    calls.push(route.request().url());
    await route.fulfill({
      contentType: "application/javascript",
      body: "/* script externo interceptado no teste; nenhum dado enviado */",
    });
  },
);
const page = await ctx.newPage();
try {
  await page.goto("http://127.0.0.1:4174", { waitUntil: "networkidle" });
  assert.equal(calls.length, 0);
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  assert.equal(calls.length, 0);
  await page.getByRole("button", { name: "Preferências de cookies" }).click();
  await page.getByRole("button", { name: "Aceitar", exact: true }).click();
  await page.waitForTimeout(300);
  assert.equal(calls.length, 2);
  await page
    .getByRole("button", { name: "Quero a página única", exact: true })
    .click();
  assert.equal(
    await page.evaluate(
      () =>
        window.dataLayer.filter(
          (x) => x[0] === "event" && x[1] === "clique_preco",
        ).length,
    ),
    1,
  );
  for (const value of ["Ana", "Espaço Jardim", "Belém, Pará"]) {
    await page.locator("#lead-input").fill(value);
    await page.locator("#lead-input").press("Enter");
  }
  for (const value of ["Só tenho Instagram", "Sim, quero ver a demonstração"]) {
    await page.getByRole("button", { name: value, exact: true }).click();
    await page.waitForTimeout(240);
  }
  assert.equal(
    await page.evaluate(
      () =>
        window.dataLayer.filter(
          (x) => x[0] === "event" && x[1] === "conclusao_formulario",
        ).length,
    ),
    0,
  );
  await ctx.route("https://wa.me/**", (r) =>
    r.fulfill({ body: "Conversa interceptada; não enviada." }),
  );
  const popup = page.waitForEvent("popup");
  await page
    .getByRole("link", {
      name: "Enviar para o WhatsApp da Tessura",
      exact: true,
    })
    .click();
  await (await popup).close();
  const events = await page.evaluate(() =>
    window.dataLayer.filter((x) => x[0] === "event").map((x) => [...x]),
  );
  assert.equal(events.filter((x) => x[1] === "conclusao_formulario").length, 1);
  assert.equal(events.filter((x) => x[1] === "clique_whatsapp").length, 1);
  assert(!JSON.stringify(events).includes("Ana"));
  assert(!JSON.stringify(events).includes("Belém"));
  await page.locator("footer").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Preferências de cookies" }).click();
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  assert.equal(await page.evaluate(() => window["ga-disable-G-TEST123"]), true);
  const meta = await page.evaluate(() => window.fbq.queue);
  assert(meta.some((x) => x[0] === "consent" && x[1] === "revoke"));
  await fs.writeFile(
    "../revisao-v2/medicao-simulada.json",
    JSON.stringify(
      {
        result: "PASS",
        note: "Identificadores simulados somente no build isolado de testes. Scripts e WhatsApp interceptados; nenhum dado enviado.",
        scripts: calls,
        events,
      },
      null,
      2,
    ),
  );
  console.log(
    "PASS: consentimento com identificadores simulados, eventos, conclusão só no clique final e revogação.",
  );
} finally {
  await browser.close();
  server.kill();
}
