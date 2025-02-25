'use client'

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import BookCard from "./BookCard";

export default function Books() {
  const [popularBooks, setPopularBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const maxResults = 10;

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/books/search?q=fiction+bestseller&maxResults=${maxResults}&startIndex=${startIndex}`
      );
      const data = await res.json();

      if (data.items) {
        setPopularBooks((prev) => [...prev, ...data.items]);
        setStartIndex((prev) => prev + maxResults);
      }
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Most Popular Books</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {popularBooks?.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <Button
        onClick={fetchBooks}
        className="mt-8 mx-auto block"
        variant="outline"
        disabled={loading}
      >
        {loading ? "Loading..." : "Load More"}
      </Button>
    </section>
  );
}
