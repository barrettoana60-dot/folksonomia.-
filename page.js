import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/auth';
import { submitValidation } from '@/lib/server-service';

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
    const payload = await submitValidation({ ...body, reviewer: 'Admin' });
    return NextResponse.json(payload);
  } catch (error) {
    const status = error.message === 'Não autorizado' ? 401 : 400;
    return NextResponse.json({ error: error.message || 'Falha ao salvar validação.' }, { status });
  }
}
