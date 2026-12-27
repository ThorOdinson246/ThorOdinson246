// Drawings shown in the sketchbook easter egg.
//
// To add one: drop the image into `public/sketches/` and list it here. The
// `.sketch-drawing` filter in globals.css tints any photo to match the page.

export interface Sketch {
  file: string; // path under /sketches/
  alt: string; // read by screen readers, not shown
}

export const sketches: Sketch[] = [
  { file: "/sketches/dragon.webp", alt: "Drawing of a dragon standing on a rock" },
  { file: "/sketches/wolf.webp", alt: "Drawing of a wolf's face" },
  { file: "/sketches/face.webp", alt: "Drawing of a face with closed eyes, dissolving into smoke" },
  { file: "/sketches/lake.webp", alt: "Drawing of a mountain lake with trees and two kayakers" },
];
