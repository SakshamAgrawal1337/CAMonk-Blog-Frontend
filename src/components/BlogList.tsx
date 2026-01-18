import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/api/blogs";
import type{ Blog } from "@/types/blog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Props = {
  onSelect: (id: string) => void;
};

export default function BlogList({ onSelect }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data: blogs, isLoading, isError } = useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  // const formatRelativeDate = (dateString: string) => {
  //   const date = new Date(dateString);
  //   const now = new Date();
  //   const diffTime = now.getTime() - date.getTime();
  //   const seconds = Math.floor(diffTime / 1000);
  //   const minutes = Math.floor(seconds / 60);
  //   const hours = Math.floor(minutes / 60);
  //   const days = Math.floor(hours / 24);    
  //     if (days >= 1) {
  //   return days === 1 ? '1 day ago' : `${days} days ago`;}
  //   if (hours >= 1) return `${hours} hr${hours > 1 ? 's' : ''} ago`;
  //   if (minutes >= 1) return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
  //   return `${seconds} sec${seconds > 1 ? 's' : ''} ago`;
  
  // };
    const formatRelativeDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const seconds = Math.floor(diffTime / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24); 
    // const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);
    if (years >= 1) {
    return years === 1 ? '1 year ago' : `${years} years ago`;}
    if (months >= 1) {
    return months === 1 ? '1 month ago' : `${months} months ago`;}
    // if (weeks >= 1) {
    // return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;}   
      if (days >= 1) {
    return days === 1 ? '1 day ago' : `${days} days ago`;}
    if (hours >= 1) return `${hours} hr${hours > 1 ? 's' : ''} ago`;
    if (minutes >= 1) return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
    return `${seconds} sec${seconds > 1 ? 's' : ''} ago`;
  
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (isError) {
    return <p className="text-red-500">Failed to load blogs.</p>;
  }

  if (!blogs || blogs.length === 0) {
    return <p className="text-gray-500">No blogs available.</p>;
  }

  // const sortedBlogs = blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onSelect(id);
  };

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <Card
          key={blog.id}
          className={`cursor-pointer hover:shadow-xl  transition-all duration-200 ${
            selectedId === blog.id ? "border-l-8 border-indigo-500 shadow-lg" : "shadow-sm"
          }`}
          onClick={() => handleSelect(blog.id)}
        >
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="text-sm text-muted-foreground">
                  {blog.category.join(", ")}
                </div>
                <CardTitle className="text-lg">{blog.title}</CardTitle>
                
              </div>
              <div className="text-xs text-muted-foreground">
                {formatRelativeDate(blog.date)}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>{blog.description}</CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
