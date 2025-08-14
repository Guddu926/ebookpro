import express from 'express';
import { fetchDemo } from './demo.controller';

const DemoRouter = express.Router();

DemoRouter.get('/', fetchDemo);

export default DemoRouter;