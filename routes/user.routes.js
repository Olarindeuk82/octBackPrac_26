const express = require("express");
const { registerUser, fetchUsers, loginUser, fetchUserById, updateUser, deleteUser } = require("../controllers/user.controller");
const verifyAuth = require("../middleware/auth.middleware");
const router = express.Router();

router.post("/register", registerUser)
router.get("/getUsers", verifyAuth, fetchUsers)
router.post("/login", loginUser)
router.get("/getUser/:id", fetchUserById)
router.post("/updateUser/:id", updateUser)
router.get("/deleteUser/:id", deleteUser) 

module.exports = router