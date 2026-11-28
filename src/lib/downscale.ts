"use client";

/**
 * Shrink a photo before it is sent to a vision model.
 *
 * A phone camera produces a 3000px JPEG. Vision models bill by image tokens, which
 * scale with the pixel count, and on Groq's free tier the whole per-minute budget is
 * 8,000 tokens shared between the image, the prompt and the reply — so an unresized
 * photo could consume the entire minute on its own and the request would be refused
 * before it started.
 *
 * 1024px on the long edge is comfortably enough to read handwriting, and cuts a
 * typical camera photo to a fraction of its original tokens. JPEG rather than PNG
 * because a photograph is a photograph.
 */
export async function downscaleImage(file: File, maxEdge = 1024, quality = 0.82): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Could not read that file."));
    r.readAsDataURL(file);
  });

  // A browser that cannot do this (very old, or canvas blocked) still gets to submit
  // — the original is worse for tokens but better than a dead button.
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("Could not decode that image."));
      i.src = dataUrl;
    });

    const longest = Math.max(img.width, img.height);
    if (longest <= maxEdge) return dataUrl;

    const scale = maxEdge / longest;
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return dataUrl;
    // Better downsampling than the default, which matters for small handwriting.
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, w, h);

    const out = canvas.toDataURL("image/jpeg", quality);
    // Guard against the pathological case where re-encoding grew the file.
    return out.length < dataUrl.length ? out : dataUrl;
  } catch {
    return dataUrl;
  }
}
