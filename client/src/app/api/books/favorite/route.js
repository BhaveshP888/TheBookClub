export async function POST(request) {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { googleBooksId } = await request.json();
    await connectDB();

    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { favoriteBooks: googleBooksId } }
    );

    return NextResponse.json({ message: 'Book favorited' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}