import { chromium } from "playwright";
import fs from "node:fs/promises";
const dir = "../revisao";
await fs.mkdir(dir, { recursive: true });
const b = await chromium.launch({ channel: "msedge", headless: true });
for (const [width, height] of [
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
  [360, 800],
]) {
  const page = await b.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  await page.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  await page.screenshot({ path: dir + `/hero-${width}-0400.png` });
  await page.waitForTimeout(1100);
  await page.screenshot({ path: dir + `/hero-${width}-1500.png` });
  await page.waitForTimeout(1700);
  await page.screenshot({ path: dir + `/hero-${width}-3200.png` });
  const overflow = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    button: document.querySelector(".hero-actions").getBoundingClientRect()
      .bottom,
  }));
  console.log(width, overflow);
  for (const id of [
    "trabalhos",
    "servicos",
    "entrega",
    "como-funciona",
    "precos",
    "sobre",
    "duvidas",
    "contato",
  ]) {
    await page.locator("#" + id).scrollIntoViewIfNeeded();
    await page.waitForTimeout(850);
    if (width === 390 || width === 1440)
      await page.screenshot({ path: dir + `/${id}-${width}.png` });
  }
  await page.evaluate(() =>
    document
      .querySelectorAll(".reveal-pending")
      .forEach((x) => x.classList.remove("reveal-pending")),
  );
  await page.evaluate(() => {
    document.activeElement?.blur();
    scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(400);
  await page.screenshot({
    path: dir + `/pagina-completa-${width}.jpg`,
    fullPage: true,
    type: "jpeg",
    quality: 80,
  });
  await page.close();
}
await b.close();
