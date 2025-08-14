import { v4 as uuidv4 } from 'uuid';
import { Book, CreateBookDto, UpdateBookDto } from '../types';

// In-memory database
let books: Book[] = [];

export const getAllBooks = (): Book[] => {
  return books;
};

export const getBookById = (id: string): Book | undefined => {
  return books.find(book => book.id === id);
};

export const createBook = (bookData: CreateBookDto): Book => {
  const newBook: Book = {
    id: uuidv4(),
    ...bookData
  };
  
  books.push(newBook);
  return newBook;
};

export const updateBook = (id: string, bookData: UpdateBookDto): Book | undefined => {
  const bookIndex = books.findIndex(book => book.id === id);
  
  if (bookIndex === -1) {
    return undefined;
  }
  
  // Update only the fields that are provided
  books[bookIndex] = {
    ...books[bookIndex],
    ...bookData
  };
  
  return books[bookIndex];
};

export const deleteBook = (id: string): boolean => {
  const initialLength = books.length;
  books = books.filter(book => book.id !== id);
  
  return books.length < initialLength;
};

// For testing purposes
export const resetBooks = (): void => {
  books = [];
};