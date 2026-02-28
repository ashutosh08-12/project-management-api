const Board = require("../models/Board");
const Project = require("../models/Project");

exports.createBoard = async (req, res, next) => {
  try {
    const project = await Project.findById(req.body.project);

    if (!project || !project.members.includes(req.user.id))
      return res.status(403).json({ message: "Not allowed" });

    const board = await Board.create(req.body);
    res.status(201).json(board);
  } catch (err) {
    next(err);
  }
};

exports.getBoards = async (req, res, next) => {
  try {
    const boards = await Board.find({ project: req.params.projectId });
    res.json(boards);
  } catch (err) {
    next(err);
  }
};

exports.updateBoard = async (req, res, next) => {
  try {
    const board = await Board.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(board);
  } catch (err) {
    next(err);
  }
};

exports.deleteBoard = async (req, res, next) => {
  try {
    await Board.findByIdAndDelete(req.params.id);
    res.json({ message: "Board deleted" });
  } catch (err) {
    next(err);
  }
};