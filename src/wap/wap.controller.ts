import WapModel from './wap.model'
import { Request, Response } from 'express'
export const fetchWap = async (req: Request, res: Response) => {
 	res.status(200).json({message: "Hello"})
}