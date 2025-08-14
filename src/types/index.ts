export interface Book {
  id: string;
  title: string;
  author: string;
  publishedYear: number;
}

export interface CreateBookDto {
  title: string;
  author: string;
  publishedYear: number;
}

export interface UpdateBookDto {
  title?: string;
  author?: string;
  publishedYear?: number;
}

export interface ImportResult {
  addedBooksCount: number;
  errorRows: string[];
}

export interface ApiError extends Error {
  statusCode: number;
}