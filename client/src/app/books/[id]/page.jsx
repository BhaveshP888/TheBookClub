import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import BookDetails from './BookDetails';
import Loading from "./Loading.jsx";



async function getBook(id) {
  try {
    const res = await fetch(`https://www.googleapis.com/books/v1/volumes/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error('Error fetching book:', error);
    return null;
  }
}

export default async function Page(props) {
  const param = await props.params;
  const book = await getBook(param.id);
  
  if (!book) {
    notFound();
  }

  return (
    <Suspense fallback={<Loading />}>
      <BookDetails book={book} />
    </Suspense>
  );
}