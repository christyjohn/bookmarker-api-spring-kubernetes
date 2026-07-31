import { fetchBookmarks } from "@/services/api";
import Bookmarks from "@/components/Bookmarks";
import SearchForm from "@/components/SearchForm";

interface Props {
  searchParams: Promise<{
    page?: string;
    query?: string;
  }>;
}

export default async function Page({
  searchParams,
}: Props) {
  const params = await searchParams;

  const page = Number(params.page ?? "1");
  const query = params.query ?? "";

  const bookmarks = await fetchBookmarks(page, query);
  
  return (
    <>
      <SearchForm />
      <Bookmarks bookmarks={bookmarks} query={query} />
    </>
  );
}