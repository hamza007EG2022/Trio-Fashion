import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { getData, updateData } from '@/lib/storage';
import { Product } from '@/lib/types';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = getData();
    const newProduct: Product = {
      id: crypto.randomUUID(),
      name: body.name,
      price: body.price,
      description: body.description,
      category: body.category,
      image: body.image,
      createdAt: new Date().toISOString(),
    };
    const updated = updateData({
      ...data,
      products: [...data.products, newProduct],
    });
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create product' },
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
    const { id, ...updates } = await req.json();
    const data = getData();
    const updated = updateData({
      ...data,
      products: data.products.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    });
    const product = updated.products.find((p) => p.id === id);
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update product' },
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
      products: data.products.filter((p) => p.id !== id),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
