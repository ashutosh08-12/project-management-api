const Project = require("../models/Project");
const User = require("../models/User");

exports.createProject = async (req, res, next) => {
  try {
    const project = await Project.create({
      ...req.body,
      owner: req.user.id,
      members: [req.user.id],
    });

    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

exports.getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({
      members: req.user.id,
    });

    res.json(projects);
  } catch (err) {
    next(err);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project)
      return res.status(404).json({ message: "Not found" });

    if (project.owner.toString() !== req.user.id)
      return res.status(403).json({ message: "Only owner can delete" });

    await project.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};


exports.inviteMember = async (req, res, next) => {
  try {
    const { userId } = req.body;

    const project = await Project.findById(req.params.id);
    if (!project)
      return res.status(404).json({ message: "Project not found" });

    const isOwner = project.owner.toString() === req.user.id;
    const isAdmin = req.user.role === "Admin";

    if (!isOwner && !isAdmin)
      return res.status(403).json({
        message: "Only project owner or admin can invite",
      });

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    if (project.members.includes(userId))
      return res.status(400).json({
        message: "User already a project member",
      });

    project.members.push(userId);
    await project.save();

    res.json({
      message: "User invited successfully",
      project,
    });
  } catch (err) {
    next(err);
  }
};