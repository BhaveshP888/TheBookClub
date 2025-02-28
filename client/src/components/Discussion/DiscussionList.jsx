"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import DiscussionForm from "./DiscussionForm";
import DiscussionItem from "./DiscussionItem";

export default function DiscussionList({ bookId }) {
  const [discussions, setDiscussions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDiscussions() {
      try {
        const res = await fetch(`/api/books/${bookId}/discussions`);
        if (!res.ok) throw new Error("Failed to fetch discussions");
        const data = await res.json();
        setDiscussions(data);
      } catch (error) {
        toast.error("Failed to load discussions");
      } finally {
        setIsLoading(false);
      }
    }
    fetchDiscussions();
  }, [bookId]);

  const handleDiscussionAdded = (newDiscussion) => {
    setDiscussions((prev) => [newDiscussion, ...prev]);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DiscussionForm
        bookId={bookId}
        onDiscussionAdded={handleDiscussionAdded}
      />
      {discussions.length === 0 ? (
        <p className="text-center text-muted-foreground">
          No discussions yet. Start one!
        </p>
      ) : (
        discussions.map((discussion) => (
          <DiscussionItem key={discussion._id} discussion={discussion} />
        ))
      )}
    </div>
  );
}
