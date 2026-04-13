import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/auth';
import { createWork, deleteWork } from '@/lib/server-service';

function requireAdmin() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const payload = verifySessionToken(token);
  if (!payload || payload.role !== 'admin') throw new Error('Não autorizado');
  return payload;
}

export async function POST(request) {
  try {
    requireAdmin();
    const body = await request.json();
    const created = await createWork(body);
    return NextResponse.json({ created });
  } catch (error) {
    const status = error.message === 'Não autorizado' ? 401 : 400;
    return NextResponse.json({ error: error.message || 'Falha ao cadastrar obra.' }, { status });
  }
}

export async function DELETE(request) {
  try {
    requireAdmin();
    const { searchParams } = new URL(request.url);
    const workId = searchParams.get('id');
    if (!workId) throw new Error('Id da obra não informado.');
    await deleteWork(workId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const status = error.message === 'Não autorizado' ? 401 : 400;
    return NextResponse.json({ error: error.message || 'Falha ao remover obra.' }, { status });
  }
}
