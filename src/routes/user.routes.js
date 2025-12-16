import { Router } from 'express';
import { create } from '../controllers/user.controller.js';

const router = new Router();

router.post('/', create); // POST /api/users

export default router;