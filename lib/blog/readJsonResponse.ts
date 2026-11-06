/**
 * Parse a fetch Response as JSON without throwing cryptic
 * "Unexpected token 'R'" errors when the body is plain text
 * (e.g. Vercel "Request Entity Too Large").
 */
export async function readJsonResponse<T extends Record<string, unknown>>(
  response: Response,
): Promise<T> {
  const text = await response.text();
  if (!text) {
    throw new Error(
      response.ok
        ? "Empty response from server"
        : `Request failed (${response.status})`,
    );
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    if (/request entity too large/i.test(text)) {
      throw new Error(
        "Image is too large for upload (Vercel limit ~4.5MB). Use a smaller JPG/PNG or let the compressor shrink it.",
      );
    }
    if (/payload too large/i.test(text)) {
      throw new Error("Upload is too large. Try a smaller image (under 3MB).");
    }
    throw new Error(
      text.slice(0, 160) || `Request failed (${response.status})`,
    );
  }
}
