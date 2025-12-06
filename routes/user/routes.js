const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  createUser,
  getUser,
} = require('../../controllers/user/controller.js');

router.get('/', getAllUsers);
router.get('/email', getUser);
router.post('/', createUser);

module.exports = router;
