import { NextResponse } from 'next/server';
import { currentUser } from "@clerk/nextjs/server";
import Discussion from '@/models/Discussion.model';
import connectDB from '@/lib/db';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const bookId = searchParams.get('bookId');

  try {
    await connectDB();
    const discussions = await Discussion.find({ bookId })
      .sort({ createdAt: -1 });
    return NextResponse.json(discussions);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const { userId } = currentUser();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { bookId, content } = await request.json();
    await connectDB();

    const discussion = await Discussion.create({
      bookId,
      userId,
      content,
      replies: []
    });

    return NextResponse.json(discussion);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}