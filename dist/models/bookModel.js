"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetBooks = exports.deleteBook = exports.updateBook = exports.createBook = exports.getBookById = exports.getAllBooks = void 0;
const uuid_1 = require("uuid");
// In-memory database
let books = [];
const getAllBooks = () => {
    return books;
};
exports.getAllBooks = getAllBooks;
const getBookById = (id) => {
    return books.find(book => book.id === id);
};
exports.getBookById = getBookById;
const createBook = (bookData) => {
    const newBook = Object.assign({ id: (0, uuid_1.v4)() }, bookData);
    books.push(newBook);
    return newBook;
};
exports.createBook = createBook;
const updateBook = (id, bookData) => {
    const bookIndex = books.findIndex(book => book.id === id);
    if (bookIndex === -1) {
        return undefined;
    }
    // Update only the fields that are provided
    books[bookIndex] = Object.assign(Object.assign({}, books[bookIndex]), bookData);
    return books[bookIndex];
};
exports.updateBook = updateBook;
const deleteBook = (id) => {
    const initialLength = books.length;
    books = books.filter(book => book.id !== id);
    return books.length < initialLength;
};
exports.deleteBook = deleteBook;
// For testing purposes
const resetBooks = () => {
    books = [];
};
exports.resetBooks = resetBooks;
