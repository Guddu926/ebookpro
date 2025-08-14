import DemoModel from './demo.model'
import { Request, Response } from 'express'
export const fetchDemo = async (req: Request, res: Response) => {
 	res.status(200).json({message: "Hello"})
}