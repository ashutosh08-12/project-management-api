const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const {
  addComment,
  getComments,
  deleteComment,
} = require("../controllers/comment.controller");

router.use(auth);

router.post("/", addComment);
router.get("/:taskId", getComments);
router.delete("/:id", deleteComment);

module.exports = router;