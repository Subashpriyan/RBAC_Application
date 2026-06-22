const user = require('../models/user');

const router = require('express').Router();

router.post("/auth/register", user);
router.post("/auth/login", Login);