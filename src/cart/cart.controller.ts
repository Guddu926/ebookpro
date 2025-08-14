import CartModel from './cart.model'
import { Request, Response } from 'express'
export const fetchCart = async (req: Request, res: Response) => {
 	res.status(200).json({message: "Hello"})
}