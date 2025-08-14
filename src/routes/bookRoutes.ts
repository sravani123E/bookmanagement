import express from 'express';
import multer from 'multer';
import * as BookController from '../controllers/bookController';
import * as ImportController from '../controllers/importController';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Book CRUD routes
router.get('/', BookController.getAllBooks);
router.get('/:id', BookController.getBookById);
router.post('/', BookController.createBook);
router.put('/:id', BookController.updateBook);
router.delete('/:id', BookController.deleteBook);

// CSV import route
router.post('/import', upload.single('file'), ImportController.importBooks);

export default router;