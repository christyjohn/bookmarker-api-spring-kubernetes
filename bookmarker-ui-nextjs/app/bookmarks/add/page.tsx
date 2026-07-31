"use client";

import { useState } from "react";
import { saveBookmark } from "@/services/api";

export default function AddBookmark() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!url.trim()) {
      alert("Please enter URL");
      return;
    }

    await saveBookmark({
      title,
      url,
    });

    setTitle("");
    setUrl("");
    setMessage("Bookmark saved successfully");
  };

  return (
    <div className="card">
      <div className="card-header text-center">
        <h2>Create New Bookmark</h2>
      </div>

      <div className="card-body">
        {message && (
          <div className="alert alert-primary">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="url" className="form-label">
              URL
            </label>

            <input
              id="url"
              className="form-control"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title
            </label>

            <input
              id="title"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}