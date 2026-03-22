import { Router } from "express";
import * as CS  from "./comments.service.js";

export const  commentsRouter=Router()
commentsRouter.post("/createBulkComments",CS.createBulkComments)
commentsRouter.patch("/updateComment",CS.updateComment)
commentsRouter.get("/upsertComment",CS.upsertComment)
commentsRouter.get("/commentMatch",CS.commentMatch)
commentsRouter.get("/recentComments/:postId",CS.recentComments)
commentsRouter.get("/getById/:id",CS.getById)


