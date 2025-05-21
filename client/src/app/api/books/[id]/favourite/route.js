import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import User from "@/models/User.model";
import connectDB from "@/lib/db";

export async function POST(request, { params }) {
  const { userId } = getAuth(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { action } = await request.json();
    await connectDB();

    if (action === "favorite") {
      await User.findOneAndUpdate(
        { clerkId: userId },
        { $addToSet: { favouriteBooks: params.id } },
        { upsert: true }
      );
      return NextResponse.json({ message: "Book favorited" });
    } else if (action === "unfavorite") {
      await User.findOneAndUpdate(
        { clerkId: userId },
        { $pull: { favouriteBooks: params.id } }
      );
      return NextResponse.json({ message: "Book unfavorited" });
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
