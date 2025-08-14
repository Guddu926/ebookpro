import express from 'express';
import { fetchCart } from './cart.controller';

const CartRouter = express.Router();

CartRouter.get('/', fetchCart);

export default CartRouter;