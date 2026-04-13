import { NextResponse } from 'next/server';
import { getPublicBootstrap } from '@/lib/server-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const payload = await getPublicBootstrap();
    return NextResponse.json(payload);
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Falha ao carregar dados.' }, { status: 500 });
  }
}
