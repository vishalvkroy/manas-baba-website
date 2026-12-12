// Shared by next.config.ts, the image loader and scripts/resize-images.mjs.
export const DEVICE_SIZES = [640, 750, 828, 1080, 1200, 1920];
export const IMAGE_SIZES = [96, 128, 256, 384];
export const IMAGE_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES];
export const IMAGE_QUALITY = 62;
