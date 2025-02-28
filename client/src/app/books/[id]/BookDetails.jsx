'use client';

import { useState } from "react";
import { Heart, Users, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import DiscussionList from "@/components/Discussion/DiscussionList";
import Loading from "./Loading"

export default function BookDetails({ book }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);


  const { volumeInfo } = book;

    const getBookImage = () => {
      const baseUrl = volumeInfo?.imageLinks?.thumbnail;
      if (!baseUrl) return "/placeholder.png";

      // Replace zoom parameter for higher quality
      return baseUrl.replace("zoom=1", "zoom=3");
    };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="p-6">
          <img
            src={getBookImage()}
            alt={volumeInfo?.title}
            className="w-full rounded-lg shadow-lg"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/placeholder.png";
            }}
          />
          <div className="mt-6 space-y-4">
            <Button
              className="w-full"
              variant="default"
              onClick={() => setIsFavorited(!isFavorited)}
            >
              <Heart
                className={`mr-2 ${
                  isFavorited ? "fill-current text-red-500" : ""
                }`}
              />
              {isFavorited ? "Favorited" : "Add to Favorites"}
            </Button>
          </div>
        </Card>

        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-2">{volumeInfo?.title}</h1>
          <p className="text-muted-foreground mb-6">
            By {volumeInfo?.authors?.join(", ")}
          </p>

          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="discussions">Discussions</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-4">
              <div className="prose dark:prose-invert max-w-none">
                <div
                  dangerouslySetInnerHTML={{
                    __html: volumeInfo?.description,
                  }}
                />
                <div className="mt-4">
                  <h3 className="text-lg font-semibold">Information</h3>
                  <ul className="mt-2 space-y-2">
                    <li>
                      <span className="font-medium">Published:</span>{" "}
                      {volumeInfo?.publishedDate}
                    </li>
                    <li>
                      <span className="font-medium">Pages:</span>{" "}
                      {volumeInfo?.pageCount}
                    </li>
                    <li>
                      <span className="font-medium">Categories:</span>{" "}
                      {volumeInfo?.categories?.join(", ")}
                    </li>
                    <li>
                      <span className="font-medium">Publisher:</span>{" "}
                      {volumeInfo?.publisher}
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="discussions">
                <DiscussionList bookId={book.id} />
            </TabsContent>

            <TabsContent value="groups">
              <div className="space-y-4">
                <Button>
                  <Users className="mr-2" /> Create New Group
                </Button>
                {/* Groups list will go here */}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}