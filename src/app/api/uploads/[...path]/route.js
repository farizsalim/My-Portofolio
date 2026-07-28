import { readFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const STORAGE_ROOT = path.resolve(process.cwd(), 'storage', 'uploads');

const MIME_BY_EXT = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

function isValidPathSegment(segment) {
  return Boolean(segment) && !segment.includes('..') && !segment.includes('\\') && !segment.includes('/');
}

function normalizeSegments(rawSegments) {
  if (!Array.isArray(rawSegments) || rawSegments.length === 0) return null;
  if (!rawSegments.every(isValidPathSegment)) return null;
  return rawSegments;
}

export async function GET(_request, { params }) {
  const rawSegments = (await params)?.path;
  const segments = normalizeSegments(rawSegments);
  if (!segments) {
    return NextResponse.json({ error: 'Path gambar tidak valid.' }, { status: 400 });
  }

  const resolvedPath = path.resolve(STORAGE_ROOT, ...segments);
  if (!resolvedPath.startsWith(STORAGE_ROOT + path.sep) && resolvedPath !== STORAGE_ROOT) {
    return NextResponse.json({ error: 'Path gambar tidak diizinkan.' }, { status: 403 });
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_BY_EXT[ext] || 'application/octet-stream';

  try {
    const buffer = await readFile(resolvedPath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=120, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return NextResponse.json({ error: 'Gambar tidak ditemukan.' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Gagal membaca gambar.' }, { status: 500 });
  }
}
