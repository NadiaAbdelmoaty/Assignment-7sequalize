import { postsModel } from "../posts/posts.model.js";
import { UserModel } from "../user/user.model.js";
import { commentsModel } from "./comments.model.js";

const setupAssociations = () => {
UserModel.hasMany(postsModel, { foreignKey: 'userId' });
postsModel.belongsTo(UserModel, { foreignKey: 'userId' });


postsModel.hasMany(commentsModel, { foreignKey: 'postId' });
commentsModel.belongsTo(postsModel, { foreignKey: 'postId' });


UserModel.hasMany(commentsModel, { foreignKey: 'userId' });
commentsModel.belongsTo(UserModel, { foreignKey: 'userId' });
}
export { setupAssociations, UserModel, postsModel, commentsModel };