const { getUsers, getUser, createUSer, updateUser, deleteUSer } = require('../controllers/userController');

const router = require('express').Router();

router.get("/members", getUsers);
router.get("/members/id", getUser);

router.post("/members", createUSer);
router.put("/members", updateUser);

router.delete("/members/id", deleteUSer);