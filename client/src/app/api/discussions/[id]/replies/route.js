import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/dist/types/server';
import Discussion from '@/models/Discussion.model';
import connectDB from '@/lib/db';

export async function POST(request, { params }) {
  const { userId } = currentUser();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { content } = await request.json();
    await connectDB();
    
    const discussion = await Discussion.findByIdAndUpdate(
      params.id,
      {
        $push: {
          replies: {
            userId,
            content,
            createdAt: new Date()
          }
        }
      },
      { new: true }
    );

    return NextResponse.json(discussion.replies[discussion.replies.length - 1]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}