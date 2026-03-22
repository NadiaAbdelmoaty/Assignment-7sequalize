import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../../connectionDB.js";
// import { UserModel } from "../user/user.model.js";
// import { postsModel } from "../posts/posts.model.js";

export const commentsModel = sequelize.define("comments",{
    content:DataTypes.TEXT,
    
})

