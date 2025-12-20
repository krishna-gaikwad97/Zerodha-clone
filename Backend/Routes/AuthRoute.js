const router = require("express").Router();
const { Signup, Login } = require("../Controllers/AuthController");
const { userVerification } = require("../middleware/AuthMiddleware");

router.post("/signup", Signup);
router.post("/login", Login);

// protected route
router.get("/dashboard", userVerification, (req, res) => {
  res.json({
    status: true,
    user: req.user,
  });
});

module.exports = router;
