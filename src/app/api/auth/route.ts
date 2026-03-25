import { NextRequest, NextResponse } from 'next/server';
import { createUserCredentials } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, plan } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Некорректный email' }, { status: 400 });
    }

    const credentials = createUserCredentials(email, plan || 'basic');

    // In a real app we'd send email here. For now we return credentials directly.
    // await sendEmail({ to: email, credentials });

    return NextResponse.json({ success: true, credentials });
  } catch {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
