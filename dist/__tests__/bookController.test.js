"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const BookModel = __importStar(require("../models/bookModel"));
// Reset books database before each test
beforeEach(() => {
    BookModel.resetBooks();
});
describe('Book Controller', () => {
    describe('GET /books', () => {
        it('should return an empty array when no books exist', () => __awaiter(void 0, void 0, void 0, function* () {
            const response = yield (0, supertest_1.default)(app_1.default).get('/books');
            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        }));
        it('should return all books', () => __awaiter(void 0, void 0, void 0, function* () {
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
            const response = yield (0, supertest_1.default)(app_1.default).get('/books');
            expect(response.status).toBe(200);
            expect(response.body).toHaveLength(2);
            expect(response.body).toEqual(expect.arrayContaining([
                expect.objectContaining({ id: book1.id }),
                expect.objectContaining({ id: book2.id })
            ]));
        }));
    });
    describe('GET /books/:id', () => {
        it('should return 404 if book does not exist', () => __awaiter(void 0, void 0, void 0, function* () {
            const response = yield (0, supertest_1.default)(app_1.default).get('/books/non-existent-id');
            expect(response.status).toBe(404);
        }));
        it('should return the book if it exists', () => __awaiter(void 0, void 0, void 0, function* () {
            const book = BookModel.createBook({
                title: 'Test Book',
                author: 'Test Author',
                publishedYear: 2021
            });
            const response = yield (0, supertest_1.default)(app_1.default).get(`/books/${book.id}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual(book);
        }));
    });
    describe('POST /books', () => {
        it('should create a new book with valid data', () => __awaiter(void 0, void 0, void 0, function* () {
            const bookData = {
                title: 'New Book',
                author: 'New Author',
                publishedYear: 2023
            };
            const response = yield (0, supertest_1.default)(app_1.default)
                .post('/books')
                .send(bookData);
            expect(response.status).toBe(201);
            expect(response.body).toMatchObject(bookData);
            expect(response.body.id).toBeDefined();
            // Check if the book is actually in the database
            const allBooks = BookModel.getAllBooks();
            expect(allBooks).toHaveLength(1);
            expect(allBooks[0]).toMatchObject(bookData);
        }));
        it('should return 400 if required fields are missing', () => __awaiter(void 0, void 0, void 0, function* () {
            const invalidData = {
                title: 'Incomplete Book'
                // Missing author and publishedYear
            };
            const response = yield (0, supertest_1.default)(app_1.default)
                .post('/books')
                .send(invalidData);
            expect(response.status).toBe(400);
            // Check that no book was added
            const allBooks = BookModel.getAllBooks();
            expect(allBooks).toHaveLength(0);
        }));
        it('should return 400 if publishedYear is not a number', () => __awaiter(void 0, void 0, void 0, function* () {
            const invalidData = {
                title: 'Invalid Book',
                author: 'Some Author',
                publishedYear: '2023' // String instead of number
            };
            const response = yield (0, supertest_1.default)(app_1.default)
                .post('/books')
                .send(invalidData);
            expect(response.status).toBe(400);
            // Check that no book was added
            const allBooks = BookModel.getAllBooks();
            expect(allBooks).toHaveLength(0);
        }));
    });
    describe('PUT /books/:id', () => {
        it('should update a book if it exists', () => __awaiter(void 0, void 0, void 0, function* () {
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
            const response = yield (0, supertest_1.default)(app_1.default)
                .put(`/books/${book.id}`)
                .send(updateData);
            expect(response.status).toBe(200);
            expect(response.body).toMatchObject(Object.assign(Object.assign({}, book), updateData));
            // Check if the book was actually updated in the database
            const updatedBook = BookModel.getBookById(book.id);
            expect(updatedBook).toMatchObject({
                id: book.id,
                title: 'Updated Title',
                author: 'Original Author', // Should not be changed
                publishedYear: 2022
            });
        }));
        it('should return 404 if book does not exist', () => __awaiter(void 0, void 0, void 0, function* () {
            const updateData = {
                title: 'Updated Title'
            };
            const response = yield (0, supertest_1.default)(app_1.default)
                .put('/books/non-existent-id')
                .send(updateData);
            expect(response.status).toBe(404);
        }));
    });
    describe('DELETE /books/:id', () => {
        it('should delete a book if it exists', () => __awaiter(void 0, void 0, void 0, function* () {
            // Create a test book
            const book = BookModel.createBook({
                title: 'Book to Delete',
                author: 'Some Author',
                publishedYear: 2019
            });
            const response = yield (0, supertest_1.default)(app_1.default).delete(`/books/${book.id}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual({ message: 'Book deleted successfully' });
            // Check if the book was actually deleted from the database
            expect(BookModel.getBookById(book.id)).toBeUndefined();
        }));
        it('should return 404 if book does not exist', () => __awaiter(void 0, void 0, void 0, function* () {
            const response = yield (0, supertest_1.default)(app_1.default).delete('/books/non-existent-id');
            expect(response.status).toBe(404);
        }));
    });
});
