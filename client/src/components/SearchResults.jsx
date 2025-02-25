"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "./ui/button";
import {Image} from 'next/image';
import SearchInput from "./SearchInput";

export default function SearchResults({ query }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const res = await fetch(
          `/api/books/search?q=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setBooks(data.items || []);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    }

    if (query) {
      fetchBooks();
    }
  }, [query]);

  if (loading) return null;

  return (
    <div>
      <div className="mb-4">
        <SearchInput dark={false} />
      </div>

      <h2 className="text-2xl font-bold mb-6">Search Results for "{query}"</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export function BookCard({ book }) {
  console.log(book);
  const volumeInfo = book?.volumeInfo || {};
  const imageUrl = volumeInfo?.imageLinks?.thumbnail || '/placeholder.png';

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 shadow-lg">
      <img
        src={imageUrl || volumeInfo.imageLinks?.smallThumbnail}
        alt={volumeInfo.title || 'Book cover'}
        className="w-full h-48 object-cover rounded-md mb-4"
        
      />
      <h3 className="font-semibold text-lg mb-2 line-clamp-1">
        {volumeInfo.title || 'Untitled'}
      </h3>
      <p className="text-sm text-gray-400 mb-4 line-clamp-1">
        {volumeInfo.authors?.join(', ') || 'Unknown Author'}
      </p>
      <Button asChild className="w-full">
        <Link href={`/books/${book.id}`}>View Details</Link>
      </Button>
    </div>
  );
}
