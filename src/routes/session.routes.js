import { Router } from 'express';
import { create } from '../controllers/session.controller.js';

const router = new Router();

router.post('/', create); // POST /api/sessions

export default router;