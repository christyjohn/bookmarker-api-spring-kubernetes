import NavBar from "@/components/NavBar"

export default function AddBookmarkPage() {
  return (
    <div className="container mt-5">
        <h1>Add Bookmark</h1>

        <form>
            <div className="mb-3">
            <label className="form-label">Title</label>
            <input className="form-control" />
            </div>

            <div className="mb-3">
            <label className="form-label">URL</label>
            <input className="form-control" />
            </div>

            <button className="btn btn-primary">
            Save
            </button>
        </form>
    </div>
  );
}