const Comment = require("../models/Comment");

exports.addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      content: req.body.content,
      task: req.body.taskId,
      user: req.user.id,
    });

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({
      task: req.params.taskId,
    }).populate("user", "name email");

    res.json(comments);
  } catch (err) {
    next(err);
  }
};

exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment)
      return res.status(404).json({ message: "Not found" });

    if (comment.user.toString() !== req.user.id)
      return res.status(403).json({ message: "Not allowed" });

    await comment.deleteOne();

    res.json({ message: "Comment deleted" });
  } catch (err) {
    next(err);
  }
};