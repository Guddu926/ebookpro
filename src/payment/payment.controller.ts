import PaymentModel from './payment.model'
import { Request, Response } from 'express'
export const fetchPayment = async (req: Request, res: Response) => {
 	res.status(200).json({message: "Hello"})
}