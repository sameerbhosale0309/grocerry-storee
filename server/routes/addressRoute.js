import express, { Router } from 'express'
import authUser from '../middleware/authUser.js';
import { addAddress, getAddress } from '../controllers/addressController.js';

const addressRouter = Router();

addressRouter.post('/add',authUser,addAddress);
addressRouter.get('/get',authUser,getAddress);
 
export default addressRouter;
