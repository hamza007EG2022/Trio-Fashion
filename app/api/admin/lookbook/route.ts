import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { getData, updateData } from '@/lib/storage';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = getData();
    const newPhoto = {
      id: crypto.randomUUID(),
      imageUrl: body.imageUrl,
      caption: body.caption || '',
      order: Math.max(...data.lookbookPhotos.map((p) => p.order), 0) + 1,
      createdAt: new Date().toISOString(),
    };
    const updated = updateData({
      ...data,
      lookbookPhotos: [...data.lookbookPhotos, newPhoto],
    });
    return NextResponse.json(newPhoto, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add lookbook photo' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { photos } = await req.json();
    const data = getData();
    const updated = updateData({
      ...data,
      lookbookPhotos: photos,
    });
    return NextResponse.json(updated.lookbookPhotos);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update lookbook photos' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const data = getData();
    const updated = updateData({
      ...data,
      lookbookPhotos: data.lookbookPhotos.filter((p) => p.id !== id),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete lookbook photo' },
      { status: 500 }
    );
  }
}
