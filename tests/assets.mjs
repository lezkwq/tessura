import fs from "node:fs/promises";
import sharp from "sharp";
import assert from "node:assert/strict";
const rows = [];
for (const id of ["sitio-paraiso", "addsky", "nos-trinks", "salao-jose-leal"])
  for (const kind of ["card", "desktop", "mobile", "interna-1", "interna-2"]) {
    const path = `public/images/projects/${id}-${kind}.jpg`;
    const data = await fs.readFile(path),
      meta = await sharp(data).metadata();
    assert.equal(meta.format, "jpeg");
    assert.equal(meta.width, kind === "mobile" ? 390 : 1440);
    assert.equal(
      meta.height,
      kind === "card" ? 850 : kind === "mobile" ? 844 : 900,
    );
    const response = await fetch("http://127.0.0.1:4173" + path.slice(6));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/jpeg");
    rows.push({
      file: path,
      bytes: data.length,
      width: meta.width,
      height: meta.height,
    });
  }
const og = await sharp("public/images/og-tessura-v2.jpg").metadata();
assert.equal(og.width, 1200);
assert.equal(og.height, 630);
const source = await fs.readFile("dist/index.html", "utf8");
assert(!/Wai Man|ThermoFisher|San Diego|Adobe|Callaway/.test(source));
assert.equal((source.match(/<h1/g) || []).length, 1);
for (const name of ["sitio-paraiso", "addsky", "salao-jose-leal"]) {
  const stats = await sharp(`public/images/projects/${name}-logo.png`).stats();
  assert(stats.channels[3].min === 0);
}
await fs.writeFile(
  "../revisao-v2/arquivos-imagens.json",
  JSON.stringify(rows, null, 2),
);
console.log(
  `PASS: ${rows.length} JPGs reais, dimensões obrigatórias, arquivos servidos como imagem, logos com transparência e conteúdo sem dados da referência.`,
);
