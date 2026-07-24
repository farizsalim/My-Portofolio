/**
 * Factory for single-document GET/PUT routes.
 * Usage: export const { GET, PUT } = makeSingleDocRoute(Model, defaultValue)
 */
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongoose';

export function makeSingleDocRoute(Model, defaultValue) {
  async function GET() {
    try {
      await connectDB();
      const doc = await Model.findOne().lean();
      return NextResponse.json(doc || defaultValue);
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  async function PUT(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    try {
      await connectDB();
      const body = await req.json();
      const doc = await Model.findOneAndUpdate({}, body, {
        upsert: true,
        runValidators: true,
        returnDocument: 'after',
      }).lean();
      return NextResponse.json(doc);
    } catch (err) {
      console.error('[makeSingleDocRoute][PUT] Failed to save document:', err);
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  return { GET, PUT };
}

/**
 * Factory for multi-document GET/POST/PUT/DELETE routes.
 */
export function makeArrayDocRoute(Model, defaultValues) {
  async function GET() {
    try {
      await connectDB();
      const docs = await Model.find().sort({ order: 1, createdAt: 1 }).lean();
      return NextResponse.json(docs.length ? docs : defaultValues);
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  async function POST(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    try {
      await connectDB();
      const body = await req.json();
      const count = await Model.countDocuments();
      const doc = await Model.create({ ...body, order: count });
      return NextResponse.json(doc, { status: 201 });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  return { GET, POST };
}

export function makeArrayItemRoute(Model) {
  async function PUT(req, { params }) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    try {
      await connectDB();
      const body = await req.json();
      const { id } = await params;
      const doc = await Model.findByIdAndUpdate(id, body, { new: true }).lean();
      if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      return NextResponse.json(doc);
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  async function DELETE(_req, { params }) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    try {
      await connectDB();
      const { id } = await params;
      await Model.findByIdAndDelete(id);
      return NextResponse.json({ ok: true });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  return { PUT, DELETE };
}
