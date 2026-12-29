import fs from "node:fs/promises";
import assert from "node:assert/strict";
import sharp from "sharp";
const origin = "http://127.0.0.1:4173";
const previews = ["facebookexternalhit", "Facebot", "WhatsApp"];
const expected =
  previews.map((agent) => `User-agent: ${agent}\nAllow: /\n\n`).join("") +
  "User-agent: *\nDisallow: /\n\nUser-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent: GPTBot\nDisallow: /\n";
const robots = await (await fetch(origin + "/robots.txt")).text();
assert.equal(robots, expected);
const oldImage = await fs.readFile("public/images/og-tessura.jpg"),
  newImage = await fs.readFile("public/images/og-tessura-v2.jpg");
assert(oldImage.equals(newImage));
const metadata = await sharp(newImage).metadata();
assert.equal(metadata.width, 1200);
assert.equal(metadata.height, 630);
for (const route of [
  "/",
  "/trabalhos",
  "/sobre",
  "/privacidade",
  "/cookies",
  "/404.html",
]) {
  const html = await (await fetch(origin + route)).text();
  for (const key of ['property="og:image"', 'name="twitter:image"'])
    assert.equal(
      html.match(new RegExp("<meta\\s+" + key + '\\s+content="([^"]+)'))[1],
      "https://tessura.com.br/images/og-tessura-v2.jpg",
    );
  assert.equal(
    html.match(/<meta\s+name="robots"\s+content="([^"]+)"/)[1],
    "noindex, nofollow",
  );
  assert.equal(
    html.match(/<meta\s+property="og:image:width"\s+content="([^"]+)"/)[1],
    "1200",
  );
  assert.equal(
    html.match(/<meta\s+property="og:image:height"\s+content="([^"]+)"/)[1],
    "630",
  );
  assert.equal(
    html.match(/<meta\s+property="og:image:alt"\s+content="([^"]+)"/)[1],
    "Tessura",
  );
}
const response = await fetch(origin + "/images/og-tessura-v2.jpg");
assert.equal(response.status, 200);
assert.equal(response.headers.get("content-type"), "image/jpeg");
assert(Buffer.from(await response.arrayBuffer()).equals(newImage));
console.log(
  "PASS: somente três robôs de prévia liberados; bloqueios e noindex preservados; imagem v2 idêntica e aplicada nas seis páginas.",
);
