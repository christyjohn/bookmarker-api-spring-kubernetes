import { BookmarksResponse } from "./models";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL!;
//console.log("API:", process.env.NEXT_PUBLIC_API_URL);

export async function fetchBookmarks(
  page: number,
  query: string
): Promise<BookmarksResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
  });

  if (query) {
    params.set("query", query);
  }

  const response = await fetch(
    `${API_BASE_URL}/api/bookmarks?${params.toString()}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch bookmarks");
  }

  return response.json();
}

export async function saveBookmark(bookmark: {
  title: string;
  url: string;
}) {
  const response = await fetch(`${API_BASE_URL}/api/bookmarks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookmark),
  });

  if (!response.ok) {
    throw new Error("Failed to save bookmark");
  }

  return response.json();
}