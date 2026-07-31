import Link from "next/link";
import { Bookmark } from "@/services/models";

interface BookmarkProps {
  bookmark: Bookmark;
}

export default function BookmarkCard({ bookmark }: BookmarkProps) {
  return (
    <div className="alert alert-primary" role="alert">
      <h5 className="mb-0">
        <Link
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-decoration-none"
        >
          {bookmark.title}
        </Link>
      </h5>
    </div>
  );
}