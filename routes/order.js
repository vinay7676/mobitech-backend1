import express from 'express';
import { placeOrder, getUserOrders, getAllOrders } from '../controllers/orderController.js';

const router = express.Router();

router.post('/place', placeOrder);         
router.get('/user/:email', getUserOrders); 
router.get('/', getAllOrders);            

export default router;

