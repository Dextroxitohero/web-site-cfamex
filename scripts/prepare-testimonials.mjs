import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const assets = "C:/Users/tiras/.cursor/projects/c-Users-tiras-OneDrive-Escritorio-dev-cfamex/assets/";
const sources = {
  "estudiante-laptop.png": "Imagen_de_ChatGPT_13_dic_2026__11_01_38_p.m-1-a024c6dc-5bbe-4dc0-9f4d-00a11058ce5e.png",
  "carlos.png": "Imagen_de_ChatGPT_13_dic_2026__11_01_39_p.m-3-4a4957dc-7761-4074-9c1e-99029d5b827f.png",
  "valeria.png": "Imagen_de_ChatGPT_13_dic_2026__11_01_38_p.m-2-8a681f57-ae90-4840-87b7-044d0fcb79bb.png",
  "daniela.png": "Imagen_de_ChatGPT_13_dic_2026__11_01_40_p.m-4-613a5934-d782-48b9-b6df-d75761e4e4c6.png",
};

async function bounds(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let minx = info.width;
  let miny = info.height;
  let maxx = 0;
  let maxy = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 24) {
        if (x < minx) minx = x;
        if (y < miny) miny = y;
        if (x > maxx) maxx = x;
        if (y > maxy) maxy = y;
      }
    }
  }
  return { minx, miny, maxx, maxy, width: info.width, height: info.height };
}

fs.mkdirSync("assets-source/testimonials", { recursive: true });
fs.mkdirSync("public/images/testimonials", { recursive: true });

for (const [name, file] of Object.entries(sources)) {
  fs.copyFileSync(assets + file, path.join("assets-source/testimonials", name));
}

const laptopSrc = "assets-source/testimonials/estudiante-laptop.png";
const lb = await bounds(laptopSrc);
const pad = 8;
const left = Math.max(0, lb.minx - pad);
const top = Math.max(0, lb.miny - pad);
const width = Math.min(lb.width - left, lb.maxx - lb.minx + pad * 2);
const height = Math.min(lb.height - top, lb.maxy - lb.miny + pad * 2);
await sharp(laptopSrc)
  .extract({ left, top, width, height })
  .resize({ width: 900, withoutEnlargement: true })
  .webp({ quality: 82, alphaQuality: 90 })
  .toFile("public/images/testimonials/estudiante-laptop.webp");

for (const name of ["valeria", "carlos", "daniela"]) {
  const src = `assets-source/testimonials/${name}.png`;
  const b = await bounds(src);
  const personW = b.maxx - b.minx;
  const personH = b.maxy - b.miny;
  const side = Math.round(Math.min(personW * 0.92, personH * 0.78));
  const cx = Math.round((b.minx + b.maxx) / 2);
  const cropLeft = Math.max(0, Math.min(b.width - side, cx - Math.round(side / 2)));
  let cropTop = Math.max(0, b.miny - Math.round(side * 0.02));
  if (cropTop + side > b.height) cropTop = Math.max(0, b.height - side);
  await sharp(src)
    .extract({ left: cropLeft, top: cropTop, width: side, height: side })
    .resize(224, 224)
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(`public/images/testimonials/${name}.webp`);
  console.log(name, { side, cropLeft, cropTop, personW, personH });
}

for (const old of ["testimonio-1.webp", "testimonio-2.webp", "testimonio-3.webp"]) {
  fs.rmSync(path.join("public/images/testimonials", old), { force: true });
}
fs.rmSync("public/images/home/estudiante-laptop.webp", { force: true });

const preview = [];
for (const name of ["estudiante-laptop", "valeria", "carlos", "daniela"]) {
  preview.push(
    await sharp(`public/images/testimonials/${name}.webp`)
      .resize(200, 200, { fit: "contain", background: { r: 132, g: 87, b: 236, alpha: 1 } })
      .flatten({ background: "#8457ec" })
      .png()
      .toBuffer(),
  );
}
const out = path.join(process.env.TEMP || "/tmp", "cfa-testimonials-crops.png");
await sharp({ create: { width: 800, height: 200, channels: 3, background: "#8457ec" } })
  .composite(preview.map((input, i) => ({ input, left: i * 200, top: 0 })))
  .png()
  .toFile(out);
console.log(out);
const meta = await sharp("public/images/testimonials/estudiante-laptop.webp").metadata();
console.log("laptop", meta.width, meta.height, fs.statSync("public/images/testimonials/estudiante-laptop.webp").size);
