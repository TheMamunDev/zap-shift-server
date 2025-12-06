const express = require('express');
const router = express.Router();
const { insertRider } = require('../../controllers/riders/controller.js');
const { verifyToken } = require('../../middlewares/auth/middlewares.js');

router.post('/', verifyToken, insertRider);

module.exports = router;
