import { Book, CreateBookDto, ImportResult, UpdateBookDto } from '../types';
import * as BookModel from '../models/bookModel';

export const getAllBooks = (): Book[] => {
  return BookModel.getAllBooks();
};

export const getBookById = (id: string): Book | null => {
  const book = BookModel.getBookById(id);
  return book || null;
};

export const createBook = (bookData: CreateBookDto): Book => {
  return BookModel.createBook(bookData);
};

export const updateBook = (id: string, bookData: UpdateBookDto): Book | null => {
  const updatedBook = BookModel.updateBook(id, bookData);
  return updatedBook || null;
};

export const deleteBook = (id: string): boolean => {
  return BookModel.deleteBook(id);
};

export const importBooksFromCSV = (csvContent: string): ImportResult => {
  const lines = csvContent.split('\n').filter(line => line.trim() !== '');
  const headers = lines[0].split(',').map(header => header.trim());
  
  const titleIndex = headers.indexOf('title');
  const authorIndex = headers.indexOf('author');
  const publishedYearIndex = headers.indexOf('publishedYear');
  
  const result: ImportResult = {
    addedBooksCount: 0,
    errorRows: []
  };
  
  // Skip header row (start from index 1)
  for (let i = 1; i < lines.length; i++) {
    try {
      const line = lines[i];
      const values = line.split(',').map(value => value.trim());
      
      // Validation checks
      if (titleIndex === -1 || values[titleIndex] === '') {
        result.errorRows.push(`Row ${i + 1}: Missing title field`);
        continue;
      }
      
      if (authorIndex === -1 || values[authorIndex] === '') {
        result.errorRows.push(`Row ${i + 1}: Missing author field`);
        continue;
      }
      
      if (publishedYearIndex === -1 || values[publishedYearIndex] === '') {
        result.errorRows.push(`Row ${i + 1}: Missing publishedYear field`);
        continue;
      }
      
      const publishedYear = parseInt(values[publishedYearIndex]);
      if (isNaN(publishedYear)) {
        result.errorRows.push(`Row ${i + 1}: Invalid publishedYear - must be a number`);
        continue;
      }
      
      // Create the book
      BookModel.createBook({
        title: values[titleIndex],
        author: values[authorIndex],
        publishedYear
      });
      
      result.addedBooksCount++;
    } catch (error) {
      result.errorRows.push(`Row ${i + 1}: Error processing row - ${(error as Error).message}`);
    }
  }
  
  return result;
};