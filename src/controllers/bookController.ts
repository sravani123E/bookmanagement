import { Request, Response, NextFunction } from 'express';
import * as BookService from '../services/bookService';
import { CreateBookDto, UpdateBookDto } from '../types';

export const getAllBooks = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const books = await BookService.getAllBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

export const getBookById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const book = await BookService.getBookById(id);

    if (!book) {
      res.status(404).json({ message: `Book with id ${id} not found` });
      return;
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

export const createBook = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bookData: CreateBookDto = req.body;

    if (!bookData.title || !bookData.author || !bookData.publishedYear) {
      res.status(400).json({ message: 'Title, author and publishedYear are required fields' });
      return;
    }

    if (typeof bookData.publishedYear !== 'number') {
      res.status(400).json({ message: 'Published year must be a number' });
      return;
    }

    const newBook = await BookService.createBook(bookData);
    res.status(201).json(newBook);
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const bookData: UpdateBookDto = req.body;

    if (bookData.publishedYear !== undefined && typeof bookData.publishedYear !== 'number') {
      res.status(400).json({ message: 'Published year must be a number' });
      return;
    }

    const updatedBook = await BookService.updateBook(id, bookData);

    if (!updatedBook) {
      res.status(404).json({ message: `Book with id ${id} not found` });
      return;
    }

    res.status(200).json(updatedBook);
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const isDeleted = await BookService.deleteBook(id);

    if (!isDeleted) {
      res.status(404).json({ message: `Book with id ${id} not found` });
      return;
    }

    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    next(error);
  }
};