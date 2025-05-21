import { NextResponse } from 'next/server';
import { auth } from "@clerk/nextjs";
import User from "@/models/User.model";
import connectDB from "@/lib/db";

export async function GET(request, context) {
  const { params } = await context;
  const { userId } = auth();
  const API_KEY = process.env.GOOGLE_BOOKS_API_KEY;
  
  try {
    // Fetch book details from Google Books API
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes/${params.id}?key=${API_KEY}`
    );
    
    if (!response.ok) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    const book = await response.json();

    // If user is authenticated, add user-specific data
    if (userId) {
      await connectDB();
      const user = await User.findOne({ clerkId: userId });
      
      // Check if book is favorited
      book.isFavorited = user.favoriteBooks.includes(params.id);
      
      // Get user's groups for this book
      book.userGroups = user.groups.filter(group => group.bookId === params.id);
    }

    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request, context) {
  const { params } = await context;
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { action } = await request.json();
    await connectDB();
    
    switch(action) {
      case 'favorite':
        await User.findOneAndUpdate(
          { clerkId: userId },
          { $addToSet: { favoriteBooks: params.id } }
        );
        return NextResponse.json({ message: 'Book favorited' });
        
      case 'unfavorite':
        await User.findOneAndUpdate(
          { clerkId: userId },
          { $pull: { favoriteBooks: params.id } }
        );
        return NextResponse.json({ message: 'Book unfavorited' });
        
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}