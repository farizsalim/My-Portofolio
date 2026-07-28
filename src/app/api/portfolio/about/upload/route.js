import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export const runtime = 'nodejs';

const UPLOAD_DIR = path.join(process.cwd(), 'storage', 'uploads', 'about');
const MAX_FILE_SIZE = 8 * 1024 * 1024;

const VARIANT_PRESETS = {
  profile: { width: 1200, height: 1200, fit: 'inside', quality: 82 },
  gallery: { width: 1200, height: 720, fit: 'inside', quality: 82 },
};

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const variant = formData.get('variant') === 'profile' ? 'profile' : 'gallery';

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'File tidak ditemukan.' }, { status: 400 });
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'File harus berupa gambar.' }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'Ukuran file maksimal 8MB.' }, { status: 400 });
    }

    const preset = VARIANT_PRESETS[variant];
    const inputBuffer = Buffer.from(await file.arrayBuffer());
    const outputBuffer = await sharp(inputBuffer)
      .rotate()
      .resize({
        width: preset.width,
        height: preset.height,
        fit: preset.fit,
        withoutEnlargement: true,
      })
      .webp({ quality: preset.quality })
      .toBuffer();

    await mkdir(UPLOAD_DIR, { recursive: true });

    const fileName = `${variant}-${Date.now()}-${randomUUID()}.webp`;
    const filePath = path.join(UPLOAD_DIR, fileName);
    await writeFile(filePath, outputBuffer);

    return NextResponse.json({
      url: `/api/uploads/about/${fileName}`,
      size: outputBuffer.length,
      variant,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Upload gagal.' }, { status: 500 });
  }
}