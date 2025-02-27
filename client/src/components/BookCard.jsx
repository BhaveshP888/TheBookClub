"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {Card} from '@/components/ui/card'
import { Heart } from 'lucide-react';


export default function BookCard({ book }) {
  const volumeInfo = book?.volumeInfo;

  if (!volumeInfo) return null;

  const [isFavorited, setIsFavorited] = useState(false);

  const toggleFavorite = async () => {
    // TODO: Implement favorite toggle logic
    setIsFavorited(!isFavorited);
  };

  return (
    <Card className="overflow-hidden">
      <div className="aspect-[3/4] relative">
        <img
          src={volumeInfo.imageLinks?.thumbnail || "/placeholder-book.png"}
          alt={volumeInfo.title}
          className="object-cover w-full h-full"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/placeholder-book.png";
          }}
        />
      </div>
      <div className="p-4  ">
        <h3 className="font-semibold line-clamp-2 mb-2">{volumeInfo.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-1 mb-4">
          {volumeInfo.authors?.join(", ") || "Unknown Author"}
        </p>
        <Button asChild className="w-full">
          <Link href={`/books/${book.id}`}>View Details</Link>
        </Button>
      </div>
    </Card>
  );
}