import request from 'supertest';
import app from '../app';
import * as BookModel from '../models/bookModel';

// Reset books database before each test
beforeEach(() => {
  BookModel.resetBooks();
});

describe('Book Controller', () => {
  describe('GET /books', () => {
    it('should return an empty array when no books exist', async () => {
      const response = await request(app).get('/books');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });
    
    it('should return all books', async () => {
      // Add test books
      const book1 = BookModel.createBook({
        title: 'Test Book 1',
        author: 'Test Author 1',
        publishedYear: 2021
      });
      
      const book2 = BookModel.createBook({
        title: 'Test Book 2',
        author: 'Test Author 2',
        publishedYear: 2022
      });
      
      const response = await request(app).get('/books');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
      expect(response.body).toEqual(expect.arrayContaining([
        expect.objectContaining({ id: book1.id }),
        expect.objectContaining({ id: book2.id })
      ]));
    });
  });
  
  describe('GET /books/:id', () => {
    it('should return 404 if book does not exist', async () => {
      const response = await request(app).get('/books/non-existent-id');
      
      expect(response.status).toBe(404);
    });
    
    it('should return the book if it exists', async () => {
      const book = BookModel.createBook({
        title: 'Test Book',
        author: 'Test Author',
        publishedYear: 2021
      });
      
      const response = await request(app).get(`/books/${book.id}`);
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual(book);
    });
  });
  
  describe('POST /books', () => {
    it('should create a new book with valid data', async () => {
      const bookData = {
        title: 'New Book',
        author: 'New Author',
        publishedYear: 2023
      };
      
      const response = await request(app)
        .post('/books')
        .send(bookData);
      
      expect(response.status).toBe(201);
      expect(response.body).toMatchObject(bookData);
      expect(response.body.id).toBeDefined();
      
      // Check if the book is actually in the database
      const allBooks = BookModel.getAllBooks();
      expect(allBooks).toHaveLength(1);
      expect(allBooks[0]).toMatchObject(bookData);
    });
    
    it('should return 400 if required fields are missing', async () => {
      const invalidData = {
        title: 'Incomplete Book'
        // Missing author and publishedYear
      };
      
      const response = await request(app)
        .post('/books')
        .send(invalidData);
      
      expect(response.status).toBe(400);
      
      // Check that no book was added
      const allBooks = BookModel.getAllBooks();
      expect(allBooks).toHaveLength(0);
    });
    
    it('should return 400 if publishedYear is not a number', async () => {
      const invalidData = {
        title: 'Invalid Book',
        author: 'Some Author',
        publishedYear: '2023' // String instead of number
      };
      
      const response = await request(app)
        .post('/books')
        .send(invalidData);
      
      expect(response.status).toBe(400);
      
      // Check that no book was added
      const allBooks = BookModel.getAllBooks();
      expect(allBooks).toHaveLength(0);
    });
  });
  
  describe('PUT /books/:id', () => {
    it('should update a book if it exists', async () => {
      // Create a test book
      const book = BookModel.createBook({
        title: 'Original Title',
        author: 'Original Author',
        publishedYear: 2020
      });
      
      // Update data
      const updateData = {
        title: 'Updated Title',
        publishedYear: 2022
      };
      
      const response = await request(app)
        .put(`/books/${book.id}`)
        .send(updateData);
      
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        ...book,
        ...updateData
      });
      
      // Check if the book was actually updated in the database
      const updatedBook = BookModel.getBookById(book.id);
      expect(updatedBook).toMatchObject({
        id: book.id,
        title: 'Updated Title',
        author: 'Original Author', // Should not be changed
        publishedYear: 2022
      });
    });
    
    it('should return 404 if book does not exist', async () => {
      const updateData = {
        title: 'Updated Title'
      };
      
      const response = await request(app)
        .put('/books/non-existent-id')
        .send(updateData);
      
      expect(response.status).toBe(404);
    });
  });
  
  describe('DELETE /books/:id', () => {
    it('should delete a book if it exists', async () => {
      // Create a test book
      const book = BookModel.createBook({
        title: 'Book to Delete',
        author: 'Some Author',
        publishedYear: 2019
      });
      
      const response = await request(app).delete(`/books/${book.id}`);
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ message: 'Book deleted successfully' });
      
      // Check if the book was actually deleted from the database
      expect(BookModel.getBookById(book.id)).toBeUndefined();
    });
    
    it('should return 404 if book does not exist', async () => {
      const response = await request(app).delete('/books/non-existent-id');
      
      expect(response.status).toBe(404);
    });
  });
});