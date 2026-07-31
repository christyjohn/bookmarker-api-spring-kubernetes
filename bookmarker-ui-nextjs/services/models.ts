export interface BookmarksResponse {
  data: Bookmark[];
  totalElements: number;
  currentPage: number;
  totalPages: number;
  isFirst: boolean;
  isLast: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface Bookmark {
  id: number;
  title: string;
  url: string;
  created_at: string;
  updated_at: string;
}