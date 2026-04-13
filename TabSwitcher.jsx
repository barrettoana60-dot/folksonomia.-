import { NextResponse } from 'next/server';
import { submitTag } from '@/lib/server-service';

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = await submitTag(body);
    return NextResponse.json(payload);
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Falha ao gravar tag.' }, { status: 400 });
  }
}
