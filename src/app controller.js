import express from "express"
import { connectionDB, connectionDBSync } from "./DB/connectionDB.js"
import { postRouter } from "./modules/posts/posts.controller.js"
import { setupAssociations } from "./DB/models/comments/relations.js";
import { commentsRouter } from "./modules/comments/comments.controller.js";
import { userRouter } from "./modules/user/user.controller.js";
const app = express()
const port = 3000

export const bootstrap = ()=>{
app.use(express.json())
setupAssociations()

app.use("/user",userRouter)
app.use("/post",postRouter)
app.use("/comment",commentsRouter)


connectionDB()
connectionDBSync()

app.use((req,res,next)=>{
    res.status(404).json({message:`no page with this URL ${req.originalUrl}`})
})
app.listen(port,()=>{
    console.log("hi from server")
})
}
