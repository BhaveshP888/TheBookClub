import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import Discussion from "@/models/Discussion.model";
import connectDB from "@/lib/db";

export async function GET(request, context) {
  const {params} = await context;
  try {
    await connectDB();
    const discussions = await Discussion.find({ bookId: params.id }).sort({
      createdAt: -1,
    });
    return NextResponse.json(discussions);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request, context) {
  const { params } = await context;
  const { userId } = getAuth(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { content } = await request.json();
    await connectDB();
    const discussion = await Discussion.create({
      bookId: params.id,
      userId,
      content,
      replies: [],
    });
    return NextResponse.json(discussion);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
