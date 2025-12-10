import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    suggestions: [
      'Drove measurable gains with clear metrics.',
      'Shipped features quickly with quality.',
      'Partnered with teams to deliver outcomes.',
    ],
    echo: body,
  });
}
