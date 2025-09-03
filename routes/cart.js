import express from 'express';
import { getCart, saveCart } from '../controllers/cartController.js';

const router = express.Router();

router.get('/:email', getCart);
router.post('/save', saveCart);

export default router;