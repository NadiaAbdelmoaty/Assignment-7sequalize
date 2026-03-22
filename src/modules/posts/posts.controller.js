import { Router } from "express";
import * as Ps from "./posts.service.js";

export const postRouter = Router()
postRouter.post('/createPost',Ps.createPost)
postRouter.delete('/deletePost/:id',Ps.deletePost)
postRouter.get('/getPostsWithUser',Ps.getPostsWithUser)
postRouter.get('/getPostsWithCommentCount',Ps.getPostsWithCommentCount)


