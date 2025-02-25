import { NextResponse } from 'next/server';
import { clerkClient } from "@clerk/nextjs";

export async function GET(request, { params }) {
  try {
    const user = await clerkClient.users.getUser(params.id);
    return NextResponse.json({
      id: user.id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl
    });
  } catch (error) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }
}