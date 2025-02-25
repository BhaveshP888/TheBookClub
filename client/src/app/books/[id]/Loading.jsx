export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Book Cover Skeleton */}
        <div className="p-6 bg-card rounded-lg">
          <div className="aspect-[2/3] bg-muted rounded-lg animate-pulse" />
          <div className="mt-6 space-y-4">
            <div className="h-10 bg-muted rounded-lg animate-pulse" />
            <div className="h-10 bg-muted rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Book Details Skeleton */}
        <div className="md:col-span-2">
          <div className="h-9 bg-muted rounded w-3/4 animate-pulse mb-2" />
          <div className="h-6 bg-muted rounded w-1/2 animate-pulse mb-6" />
          
          <div className="border-b space-x-2 mb-4">
            {[1, 2, 3].map((tab) => (
              <div 
                key={tab}
                className="inline-block h-8 w-24 bg-muted rounded animate-pulse"
              />
            ))}
          </div>

          <div className="space-y-4">
            {[1, 2, 3, 4].map((line) => (
              <div 
                key={line}
                className="h-4 bg-muted rounded animate-pulse"
                style={{ width: `${Math.random() * 40 + 60}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}