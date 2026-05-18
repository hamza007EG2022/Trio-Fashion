import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { getData, updateData } from '@/lib/storage';

export async function PUT(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = getData();
    const updated = updateData({
      ...data,
      contactInfo: { ...data.contactInfo, ...body },
    });
    return NextResponse.json(updated.contactInfo);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update contact info' },
      { status: 500 }
    );
  }
}
