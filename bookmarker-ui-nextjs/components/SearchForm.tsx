"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchForm() {
  const router = useRouter();

  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = query.trim();

    if (!value) {
      router.push("/bookmarks");
      return;
    }

    router.push(
      `/bookmarks?page=1&query=${encodeURIComponent(value)}`
    );
  }

  return (
    <div className="pb-3">
      <form onSubmit={handleSearch}>
        <div className="row g-3 align-items-center">
          <div className="col">
            <input
              type="search"
              className="form-control"
              placeholder="Search bookmarks..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="col-auto">
            <button
              type="submit"
              className="btn btn-primary"
            >
              Search
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}