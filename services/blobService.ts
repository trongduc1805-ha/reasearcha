import { put } from '@vercel/blob';
import type { PutBlobResult } from '@vercel/blob';

export async function uploadFile(file: File, prefix: string = 'uploads'): Promise<PutBlobResult> {
  // Kiểm tra token từ environment variables
  const token = process.env.BLOB_READ_WRITE_TOKEN;

  if (!token) {
    console.error("BLOB_READ_WRITE_TOKEN not found in environment variables");
    throw new Error("Lỗi cấu hình: Không cung cấp Vercel Blob Token. Không thể tải tệp lên.");
  }

  const sanitizedFilename = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const blobPath = `${prefix}/${Date.now()}-${sanitizedFilename}`;

  try {
    const blob = await put(blobPath, file, {
      access: 'public',
      token: token,
      addRandomSuffix: false,
    });

    return blob;
  } catch (error) {
    console.error("Upload failed:", error);
    throw new Error("Tải tệp lên thất bại. Vui lòng thử lại.");
  }
}
