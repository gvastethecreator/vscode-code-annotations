import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const media = path.join(root, "media");

await sharp(path.join(media, "source", "code-annotations-palette.png"))
  .ensureAlpha()
  .trim({ background: clear, threshold: 4 })
  .resize(248, 248, { fit: "contain", background: clear })
  .extend({ top: 4, bottom: 4, left: 4, right: 4, background: clear })
  .png()
  .toFile(path.join(media, "icon.png"));

console.log("Rendered media/icon.png directly from the approved raster.");
