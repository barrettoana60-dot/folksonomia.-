import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/auth';
import { getAdminSnapshot } from '@/lib/server-service';

export const dynamic = 'force-dynamic';

function requireAdmin() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const payload = verifySessionToken(token);
  if (!payload || payload.role !== 'admin') throw new Error('Não autorizado');
  return payload;
}

export async function GET() {
  try {
    requireAdmin();
    const snapshot = await getAdminSnapshot();
    return NextResponse.json(snapshot);
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Não autorizado.' }, { status: error.message === 'Não autorizado' ? 401 : 500 });
  }
}
