const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const {
  create,
  getAll,
  update,
  remove,
} = require("../controllers/record.controller");

router.post("/", auth, role("admin"), create);
router.get("/", auth, role("admin", "analyst", "viewer"), getAll);
router.put("/:id", auth, role("admin"), update);
router.delete("/:id", auth, role("admin"), remove);

module.exports = router;