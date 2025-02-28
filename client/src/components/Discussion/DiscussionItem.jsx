"use client";

import { useState, useEffect } from "react";
import { UserButton } from "@clerk/nextjs";
import { formatDistanceToNow } from "date-fns";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ReplyForm from "./ReplyForm";

export default function DiscussionItem({ discussion }) {
  const [isReplying, setIsReplying] = useState(false);
  const [replies, setReplies] = useState(discussion.replies || []);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    async function fetchUserData() {
      const res = await fetch(`/api/users/${discussion.userId}`);
      if (res.ok) {
        const data = await res.json();
        setUserData(data);
      }
    }
    fetchUserData();
  }, [discussion.userId]);

  const handleReplyAdded = (newReply) => {
    setReplies((prev) => [...prev, newReply]);
    setIsReplying(false);
  };

  return (
    <Card className="p-4">
      <div className="flex items-start gap-4">
        <UserButton userId={discussion.userId} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {formatDistanceToNow(new Date(discussion.createdAt), {
                addSuffix: true,
              })}
            </span>
          </div>
          <p className="mt-2">{discussion.content}</p>
          <div className="mt-4 flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsReplying(!isReplying)}
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Reply
            </Button>
          </div>
          {isReplying && (
            <div className="mt-4">
              <ReplyForm
                discussionId={discussion._id}
                onReplyAdded={handleReplyAdded}
              />
            </div>
          )}
          {replies.length > 0 && (
            <div className="mt-4 pl-4 border-l">
              {replies.map((reply) => (
                <div key={reply._id} className="mb-2">
                  <p className="text-sm">{reply.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
