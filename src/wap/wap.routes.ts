import express from 'express';
import { fetchWap } from './wap.controller';

const WapRouter = express.Router();

WapRouter.get('/', fetchWap);

export default WapRouter;