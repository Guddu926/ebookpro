import express from 'express';
import { fetchPayment } from './payment.controller';

const PaymentRouter = express.Router();

PaymentRouter.get('/', fetchPayment);

export default PaymentRouter;