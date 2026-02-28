const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const {
  createProject,
  getProjects,
  deleteProject,
  inviteMember,
} = require("../controllers/project.controller");

router.use(auth);

router.post("/", createProject);
router.get("/", getProjects);
router.delete("/:id", deleteProject);
router.patch("/:id/invite", inviteMember);
module.exports = router;