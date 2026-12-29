import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const b = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await b.newContext({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
});
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
await p.getByRole("button", { name: "Recusar", exact: true }).click();
const shots = [];
for (const wait of [0, 600, 1100]) {
  await p.waitForTimeout(wait);
  shots.push(await p.locator("canvas").screenshot());
}
assert(!shots[0].equals(shots[1]));
assert(!shots[1].equals(shots[2]));
await p.locator("#trabalhos").scrollIntoViewIfNeeded();
await p.locator(".project-card").first().tap();
const opacity = [];
for (const wait of [70, 400, 700]) {
  await p.waitForTimeout(wait);
  opacity.push(
    Number(
      await p
        .locator(".project-overlay")
        .first()
        .evaluate((x) => getComputedStyle(x).opacity),
    ),
  );
}
assert(opacity[0] < opacity[1] && opacity[1] < opacity[2]);
await p
  .getByRole("button", { name: "Ver projeto Sítio Paraíso", exact: true })
  .tap();
await p.locator(".gallery").waitFor();
await p.goBack();
await p.locator(".gallery").waitFor({ state: "detached" });
await p
  .getByRole("button", { name: "Quero a página única", exact: true })
  .tap();
await p.locator(".lead-form").scrollIntoViewIfNeeded();
await p.waitForTimeout(650);
await p
  .locator(".lead-form")
  .screenshot({ path: "../revisao-v2/formulario-pergunta-1-390.png" });
for (const [i, value] of ["Ana", "Espaço Jardim", "Belém, Pará"].entries()) {
  await p.locator("#lead-input").fill(value);
  await p.locator("#lead-input").press("Enter");
  if (i === 0) {
    await p.waitForTimeout(400);
    await p
      .locator(".lead-form")
      .screenshot({ path: "../revisao-v2/formulario-pergunta-2-390.png" });
  }
}
for (const value of ["Só tenho Instagram", "Sim, quero ver a demonstração"]) {
  await p.getByRole("button", { name: value, exact: true }).tap();
  await p.waitForTimeout(250);
}
await p.waitForTimeout(450);
await p
  .locator(".lead-form")
  .screenshot({ path: "../revisao-v2/formulario-resumo-390.png" });
const sizes = [];
for (const [width, height] of [
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
]) {
  await p.setViewportSize({ width, height });
  await p.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
  const metrics = await p.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    ctaBottom: document.querySelector(".hero-actions").getBoundingClientRect()
      .bottom,
  }));
  assert(metrics.scrollWidth <= metrics.width);
  assert(metrics.ctaBottom < height);
  sizes.push(metrics);
}
await fs.writeFile(
  "../revisao-v2/movimento-e-mobile.json",
  JSON.stringify(
    {
      result: "PASS",
      canvasFramesDiffer: true,
      overlayOpacity: opacity,
      nativeBackClosesGallery: true,
      sizes,
    },
    null,
    2,
  ),
);
console.log(
  "PASS: rede em movimento, opacidade progressiva da camada, gesto voltar, formulário móvel e cinco larguras sem overflow.",
);
await b.close();
