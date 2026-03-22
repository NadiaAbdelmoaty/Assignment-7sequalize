import { Router } from "express";
import * as US from "./user.service.js";

export const userRouter = Router()
userRouter.post('/userCreate',US.createUser)
userRouter.patch('/updateUser/:id',US.updateUser)
userRouter.get('/findUserByEmail',US.findUserByEmail)
userRouter.get('/findUserId/:id',US.findUserId)




