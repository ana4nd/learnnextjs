"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostsResponse {
  posts: Post[];
  total: number;
}

export default function QueryExample() {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery<PostsResponse>({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await fetch("https://dummyjson.com/posts");
      if (!response.ok) throw new Error("Failed to fetch posts");
      return response.json();
    },
    staleTime: 2 * 60 * 1000,
  });

  if (isLoading) return <h1>Loading...</h1>;
  if (error) return <h1>Error loading posts</h1>;

  return (
    <div>
      <h1>This is React Query Example</h1>
      <button
        onClick={() => queryClient.invalidateQueries({ queryKey: ["posts"] })}
        className="p-2 bg-blue-500 text-white rounded-md mb-3"
      >
        Refresh Posts
      </button>
      {data?.posts.map((post) => (
        <div className="flex flex-col gap-1 p-2 border-b" key={post.id}>
          <h3 className="font-bold">{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
