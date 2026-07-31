import { BookmarksResponse } from "@/services/models";
import BookmarkCard from "./Bookmark";
import Pagination from "./Pagination";

interface BookmarksProps {
  bookmarks: BookmarksResponse;
  query?: string;
}

export default function Bookmarks({
  bookmarks,
  query,
}: BookmarksProps) {
  return (
    <>
      <Pagination
        bookmarks={bookmarks}
        query={query}
      />

      {bookmarks.data.map((bookmark) => (
        <BookmarkCard
          key={bookmark.id}
          bookmark={bookmark}
        />
      ))}
    </>
  );
}