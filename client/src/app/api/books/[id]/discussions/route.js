import { NextResponse } from 'next/server';
import { auth } from "@clerk/nextjs";
import Discussion from '@/models/Discussion.model';
import connectDB from '@/lib/db';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const discussions = await Discussion.find({ bookId: params.id });
    return NextResponse.json(discussions);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { content } = await request.json();
    await connectDB();
    
    const discussion = await Discussion.create({
      bookId: params.id,
      userId,
      content
    });

    return NextResponse.json(discussion);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}