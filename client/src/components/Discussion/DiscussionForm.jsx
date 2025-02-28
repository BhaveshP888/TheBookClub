"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function DiscussionForm({ bookId, onDiscussionAdded }) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/books/${bookId}/discussions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (!res.ok) throw new Error("Failed to post discussion");
      const newDiscussion = await res.json();
      onDiscussionAdded(newDiscussion);
      setContent("");
      toast.success("Discussion posted successfully");
    } catch (error) {
      toast.error("Failed to post discussion");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start a discussion..."
        className="min-h-[100px]"
      />
      <Button type="submit" disabled={!content || isSubmitting}>
        {isSubmitting ? "Posting..." : "Post Discussion"}
      </Button>
    </form>
  );
}
