import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
const out = "../revisao-identidade";
await fs.mkdir(out, { recursive: true });
const results = [];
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
await check(
  "Assinaturas transparentes, máscara idêntica e detalhe azul preservado",
  async () => {
    const original = await sharp("public/images/logo-tessura.png")
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const white = await sharp("public/images/logo-tessura-branca.png")
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    assert.equal(original.info.width, 1433);
    assert.equal(original.info.height, 525);
    assert.equal(white.data.length, original.data.length);
    let transparent = 0,
      accent = 0;
    for (let i = 0; i < original.data.length; i += 4) {
      assert.equal(original.data[i + 3], white.data[i + 3]);
      if (original.data[i + 3] === 0) transparent++;
      if (
        original.data[i + 1] - original.data[i] > 55 &&
        original.data[i + 2] - original.data[i] > 100 &&
        original.data[i + 3] > 200
      ) {
        accent++;
        assert.deepEqual(
          [...original.data.subarray(i, i + 3)],
          [...white.data.subarray(i, i + 3)],
        );
      }
    }
    assert(transparent > original.info.width * original.info.height * 0.5);
    assert(accent > 1000);
  },
);
await check("Avatar, Apple e favicons opacos; OG 1200×630", async () => {
  for (const [file, size] of [
    ["public/images/avatar-tessura.png", 800],
    ["public/apple-touch-icon.png", 180],
    ...[16, 32, 192].map((n) => [`public/favicon-${n}.png`, n]),
  ]) {
    const meta = await sharp(file).metadata();
    assert.equal(meta.width, size);
    assert.equal(meta.height, size);
    assert.equal(meta.hasAlpha, false);
  }
  const og = await sharp("public/images/og-tessura-v2.jpg").metadata();
  assert.equal(og.width, 1200);
  assert.equal(og.height, 630);
  assert.equal(og.format, "jpeg");
  await assert.rejects(fs.access("public/favicon.svg"));
});
await check("Busca no projeto inteiro sem o domínio antigo", async () => {
  const found = [],
    old = "www." + "tessura.com.br";
  async function walk(folder) {
    for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
      if ([".git", "node_modules"].includes(entry.name)) continue;
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) await walk(file);
      else if (
        /\.(?:tsx?|jsx?|mjs|cjs|css|json|html|txt|md|xml|ya?ml)$/.test(
          entry.name,
        ) &&
        (await fs.readFile(file, "utf8")).includes(old)
      )
        found.push(file);
    }
  }
  await walk(".");
  assert.deepEqual(found, []);
});
const browser = await chromium.launch({ channel: "msedge", headless: true });
for (const [width, height] of [
  [390, 844],
  [1440, 900],
])
  await check(
    `Topo, rodapé e menu em ${width}px sem bloco antigo nem nome pessoal`,
    async () => {
      const context = await browser.newContext({
        viewport: { width, height },
        hasTouch: width < 600,
        isMobile: width < 600,
      });
      const page = await context.newPage();
      await page.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Recusar", exact: true }).click();
      await page.mouse.move(0, 0);
      assert.equal(await page.locator("header .brand-logo").count(), 1);
      assert.equal(await page.locator("footer .brand-logo").count(), 1);
      assert.equal(await page.locator(".brand-mark,.brand-name").count(), 0);
      assert(!/Leandro/i.test(await page.locator("header").innerText()));
      assert(!/Leandro/i.test(await page.locator("footer").innerText()));
      const bounds = await page.locator("header .brand-logo").boundingBox();
      assert.equal(bounds.height, width === 390 ? 32 : 36);
      assert(Math.abs(bounds.width / bounds.height - 1433 / 525) < 0.01);
      const natural = await page
        .locator("header .brand-logo")
        .evaluate((x) => ({ w: x.naturalWidth, h: x.naturalHeight }));
      assert.equal(natural.w, 1433);
      assert.equal(natural.h, 525);
      await page.screenshot({
        path: out + `/topo-${width}.png`,
        animations: "disabled",
      });
      await page.locator("footer").scrollIntoViewIfNeeded();
      await page.screenshot({
        path: out + `/rodape-${width}.png`,
        animations: "disabled",
      });
      await page.locator("header .brand").click();
      await page.waitForLoadState("networkidle");
      assert.equal(new URL(page.url()).pathname, "/");
      if (width === 390) {
        await page.getByRole("button", { name: "Abrir menu" }).click();
        assert.equal(await page.locator(".mobile-menu .brand-logo").count(), 1);
        assert.equal(await page.locator(".mobile-menu .brand-mark").count(), 0);
        await page.screenshot({
          path: out + "/menu-390.png",
          animations: "disabled",
        });
        await page.getByRole("button", { name: "Fechar" }).click();
        assert.equal(await page.locator(".mobile-menu").count(), 0);
      }
      await context.close();
    },
  );
await check(
  "Canonical, OG, Twitter, JSON-LD, sitemap e favicons com domínio sem prefixo",
  async () => {
    const page = await browser.newPage();
    for (const route of [
      "/",
      "/trabalhos",
      "/sobre",
      "/privacidade",
      "/cookies",
    ]) {
      await page.goto("http://127.0.0.1:4173" + route, {
        waitUntil: "networkidle",
      });
      assert.equal(
        await page.locator("link[rel=canonical]").getAttribute("href"),
        "https://tessura.com.br" + route,
      );
      assert.equal(
        await page.locator('meta[property="og:url"]').getAttribute("content"),
        "https://tessura.com.br" + route,
      );
      for (const selector of [
        'meta[property="og:image"]',
        'meta[name="twitter:image"]',
      ])
        assert.equal(
          await page.locator(selector).getAttribute("content"),
          "https://tessura.com.br/images/og-tessura-v2.jpg",
        );
      assert.equal(
        await page
          .locator('meta[property="og:image:width"]')
          .getAttribute("content"),
        "1200",
      );
      assert.equal(
        await page
          .locator('meta[property="og:image:height"]')
          .getAttribute("content"),
        "630",
      );
      assert.deepEqual(
        await page
          .locator("link[rel=icon]")
          .evaluateAll((xs) => xs.map((x) => x.getAttribute("href"))),
        ["/favicon-16.png", "/favicon-32.png", "/favicon-192.png"],
      );
    }
    await page.goto("http://127.0.0.1:4173");
    const ld = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    );
    assert.equal(ld.url, "https://tessura.com.br/");
    const sitemap = await (
      await fetch("http://127.0.0.1:4173/sitemap.xml")
    ).text();
    assert.equal(
      (sitemap.match(/<loc>https:\/\/tessura\.com\.br/g) || []).length,
      5,
    );
    for (const asset of [
      "/images/logo-tessura.png",
      "/images/logo-tessura-branca.png",
      "/images/avatar-tessura.png",
      "/images/og-tessura-v2.jpg",
      "/favicon-16.png",
      "/favicon-32.png",
      "/favicon-192.png",
      "/apple-touch-icon.png",
    ]) {
      const res = await fetch("http://127.0.0.1:4173" + asset);
      assert.equal(res.status, 200);
      assert(res.headers.get("content-type").startsWith("image/"));
    }
    await page.close();
  },
);
await browser.close();
await fs.writeFile(
  out + "/testes-identidade.json",
  JSON.stringify({ at: new Date().toISOString(), results }, null, 2),
);
if (results.some((x) => x.result === "FAIL")) process.exitCode = 1;
