const express = require("express");
const router = express.Router();

const User = require("./models/user");

router.get("/test", async (req, res) => {
  try {
    const user = new User({
      name: "Test User",
      email: "test2@gmail.com"
    });

    await user.save();

    res.send("Data inserted successfully");
  } catch (error) {
    res.send(error);
  }
});

module.exports = router;