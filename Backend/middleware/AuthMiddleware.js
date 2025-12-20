const jwt = require("jsonwebtoken");

module.exports.userVerification = (req, res) => {
  const token = req.cookies.token;

  if (!token) return res.json({ status: false });

  jwt.verify(token, process.env.JWT_SECRET, (err, data) => {  // ✅ use JWT_SECRET
    if (err) return res.json({ status: false });
    return res.json({ status: true, user: data.username });    // ✅ return username
  });
};
