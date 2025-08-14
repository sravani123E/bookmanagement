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
Object.defineProperty(exports, "__esModule", { value: true });
exports.importBooksFromCSV = exports.deleteBook = exports.updateBook = exports.createBook = exports.getBookById = exports.getAllBooks = void 0;
const BookModel = __importStar(require("../models/bookModel"));
const getAllBooks = () => {
    return BookModel.getAllBooks();
};
exports.getAllBooks = getAllBooks;
const getBookById = (id) => {
    const book = BookModel.getBookById(id);
    return book || null;
};
exports.getBookById = getBookById;
const createBook = (bookData) => {
    return BookModel.createBook(bookData);
};
exports.createBook = createBook;
const updateBook = (id, bookData) => {
    const updatedBook = BookModel.updateBook(id, bookData);
    return updatedBook || null;
};
exports.updateBook = updateBook;
const deleteBook = (id) => {
    return BookModel.deleteBook(id);
};
exports.deleteBook = deleteBook;
const importBooksFromCSV = (csvContent) => {
    const lines = csvContent.split('\n').filter(line => line.trim() !== '');
    const headers = lines[0].split(',').map(header => header.trim());
    const titleIndex = headers.indexOf('title');
    const authorIndex = headers.indexOf('author');
    const publishedYearIndex = headers.indexOf('publishedYear');
    const result = {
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
        }
        catch (error) {
            result.errorRows.push(`Row ${i + 1}: Error processing row - ${error.message}`);
        }
    }
    return result;
};
exports.importBooksFromCSV = importBooksFromCSV;
