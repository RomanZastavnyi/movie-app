import { Router } from 'express';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/file.middleware.js';

import {
    create,
    update,
    remove,
    getOne,
    getMany,
    importFile
} from '../controllers/movies/index.js';

const router = new Router();    

// --- Query (Читання) ---
router.get('/', authMiddleware, getMany); // List // GET /api/movies
router.get('/:id', authMiddleware, getOne); // Show // GET /api/movies/1

// --- Command (Запис) ---
router.post('/', authMiddleware, create); // Create // POST /api/movies    
router.patch('/:id', authMiddleware, update); // Update // PATCH /api/movies/1
router.delete('/:id', authMiddleware, remove); // Delete // DELETE /api/movies/1
router.post('/import', authMiddleware, upload.single('movies'), importFile); // Import // POST /api/movies/import

export default router;