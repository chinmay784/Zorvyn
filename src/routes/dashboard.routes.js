const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const { summary } = require("../controllers/dashboard.controller");

router.get("/summary", auth, role("admin", "analyst", "viewer"), summary);

module.exports = router;