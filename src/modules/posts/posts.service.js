import { sequelize } from "../../DB/connectionDB.js";
import { commentsModel } from "../../DB/models/comments/comments.model.js";
import { postsModel } from "../../DB/models/posts/posts.model.js";
import { UserModel } from "../../DB/models/user/user.model.js";

// [1] createPost
export const createPost = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    const post = postsModel.build({ title, content, userId });
    await post.save();
    res.status(200).json({ message: `post created successfuly`, post });
  } catch (error) {
    res.status(404).json({ message: `faild to create post`, error });
  }
};
// -------------------------------------------------------
// [2]  deletePost

export const deletePost = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const { userId } = req.body;
    const post = await postsModel.findByPk(postId);
    if(!post){
    return res.status(404).json({ message: `post not found`});

    }
    if (post.userId == userId) {
        await post.destroy();
      return res.status(200).json({ message: `destroyed` });

    }else{
   return  res.status(404).json({ message: `no user for this post` });

    }
  } catch (error) {
    return res.status(404).json({ message: `faild to delete post`, error });
  }
};

// --------------------------------------
// [3]
export const getPostsWithUser = async (req, res, next) => {
  try {
    const posts = await postsModel.findAll({
      attributes: ['id', 'title'],
      include: [
        {
          model: UserModel,
       
          attributes: ['id', 'name']
        },
        {
          model: commentsModel,
          attributes: ['id', 'content']
        }
      ],
    });

    return res.status(200).json(posts);

  } catch (error) {
    return res.status(500).json({ message: `Failed to retrieve posts`, error });
  }
}

// --------------------------------------
// [4]
export const getPostsWithCommentCount= async (req, res, next) => {
  try {
    const posts = await postsModel.findAll({
      attributes: ['id', 'title',[sequelize.fn("count",sequelize.col("comments.id")),"commentsCount"]],
      include: [
        {
          model: commentsModel,
       
          attributes: []
        },
       
      ],
      group:['posts.id']
    });

    return res.status(200).json(posts);

  } catch (error) {
    return res.status(500).json({ message: `Failed to retrieve posts`, error });
  }
}
