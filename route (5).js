import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, createAdminPayload, createSessionToken, isValidAdminCredentials } from '@/lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    if (!isValidAdminCredentials(username, password)) {
      return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
    }
    const sessionPayload = createAdminPayload(username);
    const token = createSessionToken(sessionPayload);
    const response = NextResponse.json({ username, role: 'admin' });
    response.cookies.set({ name: ADMIN_COOKIE, value: token, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 8 });
    return response;
  } catch {
    return NextResponse.json({ error: 'Falha ao autenticar.' }, { status: 400 });
  }
}
