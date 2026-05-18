import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const response = NextResponse.json(
    { success: true, message: 'Logged out' },
    { status: 200 }
  );

  response.cookies.set('admin_token', '', {
    httpOnly: true,
    maxAge: 0,
  });

  return response;
}
