import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/auth';
import { exportDataset } from '@/lib/server-service';

function requireAdmin() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const payload = verifySessionToken(token);
  if (!payload || payload.role !== 'admin') throw new Error('Não autorizado');
}

export async function GET(request) {
  try {
    requireAdmin();
    const { searchParams } = new URL(request.url);
    const kind = searchParams.get('kind') || 'snapshot-json';
    const file = await exportDataset(kind);
    return new NextResponse(file.body, {
      headers: {
        'Content-Type': file.contentType,
        'Content-Disposition': `attachment; filename="${file.filename}"`
      }
    });
  } catch (error) {
    const status = error.message === 'Não autorizado' ? 401 : 400;
    return NextResponse.json({ error: error.message || 'Falha na exportação.' }, { status });
  }
}
