const env = (import.meta as any).env || {};

const CLOUD_NAME =
  env.VITE_CLOUDINARY_CLOUD_NAME ||
  env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
  'drbmtff0a';

const UPLOAD_PRESET =
  env.VITE_CLOUDINARY_UPLOAD_PRESET ||
  env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ||
  'questtours';

export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || 'Failed to upload image to Cloudinary');
  }

  const data = await response.json();
  return data.secure_url;
}
