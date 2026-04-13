import { NextResponse } from 'next/server';
import { submitQuestionnaire } from '@/lib/server-service';

export async function POST(request) {
  try {
    const body = await request.json();
    const created = await submitQuestionnaire(body);
    return NextResponse.json(created);
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Falha ao gravar questionário.' }, { status: 400 });
  }
}
