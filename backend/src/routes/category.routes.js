import express from 'express';
import { auth, isAdmin } from '../middleware/auth.js';
import { index, show, store, update } from '../controllers/category.controller.js';

const router = express.Router();

router.get('/', auth, index);
router.get('/:id', auth, show);
router.post('/', auth, isAdmin, store);
router.put('/:id', auth, isAdmin, update);

export default router;