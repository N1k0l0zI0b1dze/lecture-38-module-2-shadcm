import { NormalizedPostsResponse } from "../types/posts.types";

type FetchPostParams = {
  page: number;
  limit: number;
};

export const fetchPosts = async ({
  page,
  limit,
}: FetchPostParams): Promise<NormalizedPostsResponse> => {
  const skip = (page - 1) * limit;


  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts?limit=${limit}&skip=${skip}`, 
    {
        cache: "no-cache",
    }
  );

  if(!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const raw = await res.json();


  const totalPages = Math.ceil(raw.total / limit);

  return {
    data: raw.posts, 
    meta: {
        page: page,
        limit: limit,
        totalItems: raw.total,
        totalPages,
    },
    
  };
};
