import { Op, where } from "sequelize";
import { commentsModel, postsModel, UserModel } from "../../DB/models/comments/relations.js";

// ---------------------------------------------------------
// 1) createBulkComments

export const createBulkComments = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content || content.length == 0) {
      res.status(404).json({ message: `invalid process` });
    }
    // console.log("hi")

    const comments = await commentsModel.bulkCreate(content);
    res
      .status(200)
      .json({ message: "comments created successfuly ", comments });
  } catch (error) {
    res
      .status(404)
      .json({ message: `faild`, error: error.message, details: error.errors });
  }
};

// ---------------------------------------------------------
// 2) updateComment

export const updateComment = async (req, res, next) => {
  try {
    // const id = req.body
    const { postId, userId, content } = req.body;

    const updatedComment = await commentsModel.update(
      { content },
      { where: { userId, postId } },
    );
    if (updatedComment.length == 0 || updatedComment[0] == 0) {
      res
        .status(404)
        .json({ message: "no post for this comment", updatedComment });
    }

    res.status(200).json({ message: "updated successfuly", updatedComment });
  } catch (error) {
    res.status(404).json({ message: `faild`, error });
  }
};

// ---------------------------------------------------------
// 3) upsertComment

export const upsertComment = async (req, res, next) => {
  try {
    const { postId, userId, content } = req.body;

    const comment = await commentsModel.upsert(
      { postId, userId, content },
      { timestamps: true },
    );
    if (comment.length == 0 || comment[0] == 0) {
      res.status(404).json({ message: "no post for this comment", comment });
    }
    // console.log(comment);

    res.status(200).json({ message: "done ", comment });
  } catch (error) {
    res.status(404).json({ message: `faild`, error });
  }
};

// ---------------------------------------------------------
// 4) get the match comment

export const commentMatch = async (req, res, next) => {
  try {
    const { word } = req.query;

    if (!word) {
      res.status(404).json({ message: `please insert the word`, error });
    }
    // console.log("hi22");

    const comment = await commentsModel.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });
    console.log(comment);
    if (!comment) {
      res
        .status(404)
        .json({ message: `no comment matches this word`, error });
    }

    res.status(200).json({ message: "done ", comment });
  } catch (error) {
    res.status(404).json({ message: `faild`, error });
  }
};


// ---------------------------------------------------------
// 5) get 3 most recent comments

export const recentComments = async (req, res, next) => {
  try {
    const { postId } = req.params;
    // console.log("params received:", req.params);

    if (!postId) {
     return res.status(404).json({ message: `please insert  postId`});
    }

    const comment = await commentsModel.findAll({
      where: {postId},
      order:[['createdAt','DESC']],
      limit:3
    });
    if (comment.length==0) {
     return res.status(404).json({ message: `no comment matches this postId`});
    }

    res.status(200).json({ message: "done ", comment });
  } catch (error) {
    res.status(404).json({ message: `faild`, error });
  }
};

// ---------------------------------------------------------
// 6) getById

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    // console.log("Params received:", req.params);

    if (!id) {
     return res.status(404).json({ message: `please insert  id`});
    }

    const comment = await commentsModel.findByPk(id,{
      include:[{
        model:UserModel,
        attributes:['id','name','email']
      },
      {model:postsModel,
        attributes:['id','title','content']
      }
    ]
    });
    if (!comment) {
     return res.status(404).json({ message: `no comment matches this post`});
    }

    res.status(200).json({ message: "done ", comment });
  } catch (error) {
    res.status(404).json({ message: `faild`, error });
  }
};