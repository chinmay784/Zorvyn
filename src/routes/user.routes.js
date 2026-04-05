const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const {
  getUsers,
  updateRole,
  updateStatus,
} = require("../controllers/user.controller");

router.get("/", auth, role("admin"), getUsers);
router.put("/role/:id", auth, role("admin"), updateRole);
router.put("/status/:id", auth, role("admin"), updateStatus);

module.exports = router;