const Task = require("../models/Task");
const User = require("../models/User");
const Board = require("../models/Board");
const Project = require("../models/Project");
const APIFeatures = require("../utils/apiFeatures");

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({
      ...req.body,
      createdBy: req.user.id,
      activityLog: [{ status: req.body.status || "Todo" }],
    });

    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const features = new APIFeatures(Task.find(), req.query)
      .filter()
      .sort()
      .paginate();

    const tasks = await features.query;
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    if (req.body.status && req.body.status !== task.status) {
      task.activityLog.push({ status: req.body.status });
    }

    Object.assign(task, req.body);
    await task.save();

    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};

exports.assignTask = async (req, res, next) => {
  try {
    const { userId } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task)
      return res.status(404).json({ message: "Task not found" });

    const userToAssign = await User.findById(userId);
    if (!userToAssign)
      return res.status(404).json({ message: "User not found" });

    const board = await Board.findById(task.board);
    if (!board)
      return res.status(404).json({ message: "Board not found" });

    const project = await Project.findById(board.project);
    if (!project)
      return res.status(404).json({ message: "Project not found" });

    const isOwner = project.owner.toString() === req.user.id;
    const isAdmin = req.user.role === "Admin";

    if (!isOwner && !isAdmin)
      return res.status(403).json({
        message: "Only project owner or admin can assign task",
      });

    if (!project.members.includes(userId))
      return res.status(400).json({
        message: "User is not a member of this project",
      });

    task.assignedTo = userId;
    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email");

    res.json({
      message: "Task assigned successfully",
      task: updatedTask,
    });
  } catch (err) {
    next(err);
  }
};