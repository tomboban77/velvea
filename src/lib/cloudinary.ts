import "server-only";
import { v2 as cloudinary } from "cloudinary";

let configured = false;

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function ensureConfig() {
  if (configured) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  configured = true;
}

export type UploadResult = {
  url: string;
  publicId: string;
  width: number;
  height: number;
};

export async function uploadImage(
  dataUri: string,
  folder = "velvea"
): Promise<UploadResult> {
  ensureConfig();
  const res = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "image",
    // The stored asset is the public one (its URL is in the page, JSON-LD and
    // OG tags), so cap it: 2000px covers the lightbox on a high-density screen
    // and keeps print-resolution originals off the internet. "limit" never
    // upscales a smaller photo.
    transformation: [{ width: 2000, height: 2000, crop: "limit", quality: "auto", fetch_format: "auto" }],
  });
  return {
    url: res.secure_url,
    publicId: res.public_id,
    width: res.width,
    height: res.height,
  };
}

export async function deleteImage(publicId: string): Promise<void> {
  ensureConfig();
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch {
    /* ignore */
  }
}
