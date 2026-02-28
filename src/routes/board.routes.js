const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const {
  createBoard,
  getBoards,
  updateBoard,
  deleteBoard,
} = require("../controllers/board.controller");

router.use(auth);

router.post("/", createBoard);
router.get("/:projectId", getBoards);
router.put("/:id", updateBoard);
router.delete("/:id", deleteBoard);

module.exports = router;