import { Request, Response, NextFunction } from 'express';
import * as BookService from '../services/bookService';

export const importBooks = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }

    const csvContent = req.file.buffer.toString('utf-8');
    const result = await BookService.importBooksFromCSV(csvContent);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};