// The product screenshots. Each file is a capture of the product UI with sample data. The pages build their images from these
// sources, so a new capture replaces the file and keeps its name.
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("./assets/shots/*.png", { eager: true });

export const SHOTS: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, module]) => [path.replace(/^.*\/(.+)\.png$/, "$1"), module.default]),
);

export function shot(name: string): ImageMetadata {
  const image = SHOTS[name];
  if (!image) throw new Error(`No screenshot named "${name}" in src/assets/shots/`);
  return image;
}
