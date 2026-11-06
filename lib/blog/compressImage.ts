const MAX_BYTES = 3 * 1024 * 1024; // stay under Vercel ~4.5MB body limit
const MAX_EDGE = 2000;

/**
 * Resize/compress an image in the browser before upload so we stay
 * within Vercel serverless request size limits.
 */
export async function compressImageForUpload(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed");
  }

  // GIFs / already-small files: skip heavy work when possible.
  if (file.size <= MAX_BYTES && file.type === "image/gif") {
    return file;
  }

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not process image");
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  let quality = 0.85;
  let blob: Blob | null = await canvasToBlob(canvas, "image/jpeg", quality);

  while (blob && blob.size > MAX_BYTES && quality > 0.45) {
    quality -= 0.1;
    blob = await canvasToBlob(canvas, "image/jpeg", quality);
  }

  if (!blob) {
    throw new Error("Could not compress image");
  }

  if (blob.size > MAX_BYTES) {
    throw new Error(
      "Image is still too large after compression. Please use a smaller photo (under 3MB).",
    );
  }

  const baseName = file.name.replace(/\.[^.]+$/, "") || "featured";
  return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((result) => resolve(result), type, quality);
  });
}
