import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../../connectionDB.js";
// import { postsModel } from "../posts/posts.model.js";
// import { commentsModel } from "../comments/comments.model.js";
import hoocks from "sequelize/lib/hooks";
const {Hooks}=hoocks
export const UserModel = sequelize.define("user",{
    name:DataTypes.STRING,
    email:{
        type:DataTypes.STRING,
            unique:true,
         allowNull:false,
        validate:{
            isEmail:true,
            // notNull:true,
           
            
        }
    },
    password:{
       type: DataTypes.STRING,
       min:7
    },
    role:{
        type:DataTypes.ENUM,
        values:['user','admin']
    }
},{
  
    timestamps:true,
    Hooks:{
        beforeCreate:(user)=>{
            user.checkLen()
        }
    }
})
UserModel.prototype.checkLen= function(){
    if(this.name.lenth <2){
        throw new Error(" user must be grater than 2 characters")
    }
}
// UserModel.hasMany(postsModel, { foreignKey: 'userId' })
// UserModel.hasMany(commentsModel,{ foreignKey: 'userId' })


/*
Team.hasMany(Player, {
  foreignKey: 'clubId',
});
Player.belongsTo(Team);

*/
