import Link from "next/link";
import { BookmarksResponse } from "@/services/models";

interface PaginationProps {
  bookmarks: BookmarksResponse;
  query?: string;
}

export default function Pagination({
  bookmarks,
  query,
}: PaginationProps) {
  const buildHref = (page: number) => {
    const params = new URLSearchParams({
      page: page.toString(),
    });

    if (query?.trim()) {
      params.set("query", query);
    }

    return `/bookmarks?${params.toString()}`;
  };

  return (
    <nav
      className="mb-3"
      aria-label="Bookmark pagination"
    >
      <ul className="pagination justify-content-center">

        <li
          className={`page-item ${
            bookmarks.hasPrevious ? "" : "disabled"
          }`}
        >
          <Link
            className="page-link"
            href={buildHref(1)}
            aria-disabled={!bookmarks.hasPrevious}
            tabIndex={bookmarks.hasPrevious ? 0 : -1}
          >
            First
          </Link>
        </li>

        <li
          className={`page-item ${
            bookmarks.hasPrevious ? "" : "disabled"
          }`}
        >
          <Link
            className="page-link"
            href={buildHref(bookmarks.currentPage - 1)}
            aria-disabled={!bookmarks.hasPrevious}
            tabIndex={bookmarks.hasPrevious ? 0 : -1}
          >
            Previous
          </Link>
        </li>

        <li
          className={`page-item ${
            bookmarks.hasNext ? "" : "disabled"
          }`}
        >
          <Link
            className="page-link"
            href={buildHref(bookmarks.currentPage + 1)}
            aria-disabled={!bookmarks.hasNext}
            tabIndex={bookmarks.hasNext ? 0 : -1}
          >
            Next
          </Link>
        </li>

        <li
          className={`page-item ${
            bookmarks.hasNext ? "" : "disabled"
          }`}
        >
          <Link
            className="page-link"
            href={buildHref(bookmarks.totalPages)}
            aria-disabled={!bookmarks.hasNext}
            tabIndex={bookmarks.hasNext ? 0 : -1}
          >
            Last
          </Link>
        </li>

      </ul>
    </nav>
  );
}