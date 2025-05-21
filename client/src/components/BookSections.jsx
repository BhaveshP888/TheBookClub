// components/BookSections.tsx
"use client";

import { useEffect, useState } from "react";
import BookCard from "./BookCard"; // Import BookCard as default

export default function BookSections() {
  const MAX_RESULTS = 6;

  const [popularBooks, setPopularBooks] = useState([]);
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [popularStartIndex, setPopularStartIndex] = useState(0);
  const [trendingStartIndex, setTrendingStartIndex] = useState(0);
  const [recommendedStartIndex, setRecommendedStartIndex] = useState(0);

  const fetchBooks = async (query, startIndex, sort) => {
    try {
      const response = await fetch(
        `/api/books/search?q=${query}&orderBy=${sort}&startIndex=${startIndex}&maxResults=${MAX_RESULTS}`
      );
      const data = await response.json();
      return data.items || [];
    } catch (error) {
      console.error("Error fetching books:", error);
      return [];
    }
  };

  const loadMore = async (category, startIndex) => {
    let query = "";
    let sort = "relevance";

    switch (category) {
      case "popular":
        query = "subject:bestsellers";
        sort = "relevance";
        break;
      case "trending":
        query = "subject:fiction";
        sort = "newest";
        break;
      case "recommended":
        query = "subject:self-help";
        sort = "relevance";
        break;
    }

    const newBooks = await fetchBooks(query, startIndex, sort);

    switch (category) {
      case "popular":
        setPopularBooks((prev) => [...prev, ...newBooks]);
        setPopularStartIndex(startIndex);
        break;
      case "trending":
        setTrendingBooks((prev) => [...prev, ...newBooks]);
        setTrendingStartIndex(startIndex);
        break;
      case "recommended":
        setRecommendedBooks((prev) => [...prev, ...newBooks]);
        setRecommendedStartIndex(startIndex);
        break;
    }
  };

  useEffect(() => {
    const initialFetch = async () => {
      const popular = await fetchBooks("subject:bestsellers", 0, "relevance");
      const trending = await fetchBooks("subject:fiction", 0, "newest");
      const recommended = await fetchBooks("subject:self-help", 0, "relevance");

      setPopularBooks(popular);
      setTrendingBooks(trending);
      setRecommendedBooks(recommended);
    };

    initialFetch();
  }, []);

  const Section = ({ title, books, onShowMore }) => (
    <div className="mb-8 ">
      <h2 className="text-2xl font-bold mb-4 text-white">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {books?.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      {/* <button
        onClick={onShowMore}
        className="mt-8 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
      >
        Show More {title}
      </button> */}
    </div>
  );

  return (
    <div className="container mx-auto p-4 space-y-20 ">
      <Section
        title="Popular Books"
        books={popularBooks}
        onShowMore={() => loadMore("popular", popularStartIndex + MAX_RESULTS)}
      />

      <Section
        title="Trending Now"
        books={trendingBooks}
        onShowMore={() =>
          loadMore("trending", trendingStartIndex + MAX_RESULTS)
        }
      />

      <Section
        title="Recommended For You"
        books={recommendedBooks}
        onShowMore={() =>
          loadMore("recommended", recommendedStartIndex + MAX_RESULTS)
        }
      />
    </div>
  );
}
