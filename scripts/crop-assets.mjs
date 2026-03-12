// scripts/crop-assets.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const inFile = path.resolve("src/assets/sprite.png");
const outDir = path.resolve("src/assets");

if (!fs.existsSync(inFile)) {
  console.error("No encuentro src/assets/sprite.png");
  process.exit(1);
}

/**
 * Coordenadas BASE (las que yo usé) sobre un sprite de referencia.
 * Si tu sprite está exportado en otra escala (1x/2x/3x), esto lo ajusta.
 */
const BASE_W = 2048;
const BASE_H = 1152;

const cropsBase = [
  // flores
  { name: "floral_top.png", x: 122, y: 115, w: 691, h: 178 },
  { name: "floral_bottom_left.png", x: 115, y: 532, w: 480, h: 505 },
  { name: "floral_right.png", x: 1453, y: 333, w: 480, h: 688 },

  // íconos
  { name: "icon_church.png", x: 965, y: 118, w: 126, h: 207 },
  { name: "icon_cheers.png", x: 949, y: 378, w: 148, h: 198 },
  { name: "icon_rings.png", x: 1205, y: 164, w: 188, h: 124 },
  { name: "icon_envelope.png", x: 1508, y: 169, w: 162, h: 119 },
  { name: "icon_dress.png", x: 1216, y: 403, w: 167, h: 130 },
];

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

async function run() {
  const meta = await sharp(inFile).metadata();
  const W = meta.width;
  const H = meta.height;

  if (!W || !H) throw new Error("No pude leer el tamaño del sprite.");

  const sx = W / BASE_W;
  const sy = H / BASE_H;

  console.log("Sprite:", W, "x", H);
  console.log("Escala:", sx.toFixed(3), sy.toFixed(3));

  for (const c of cropsBase) {
    const left = Math.round(c.x * sx);
    const top = Math.round(c.y * sy);
    const width = Math.round(c.w * sx);
    const height = Math.round(c.h * sy);

    // clamp para no pasarnos de bordes
    const safeLeft = clamp(left, 0, W - 1);
    const safeTop = clamp(top, 0, H - 1);
    const safeW = clamp(width, 1, W - safeLeft);
    const safeH = clamp(height, 1, H - safeTop);

    const outFile = path.join(outDir, c.name);

    await sharp(inFile)
      .extract({ left: safeLeft, top: safeTop, width: safeW, height: safeH })
      .png()
      .toFile(outFile);

    console.log("OK:", c.name);
  }

  console.log("Listo. Archivos generados en src/assets/");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});