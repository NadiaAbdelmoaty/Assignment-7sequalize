import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../../connectionDB.js";


export const postsModel = sequelize.define("posts",{
    title:DataTypes.STRING,
    content:DataTypes.TEXT,
  

},{
      paranoid:true
})

