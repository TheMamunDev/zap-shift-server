const express = require('express');
const router = express.Router();

const {
  getAllPercels,
  insertPercel,
  deletePercel,
} = require('../../controllers/percels/controller.js');
const { verifyToken } = require('../../middlewares/auth/middlewares.js');

router.get('/', verifyToken, getAllPercels);
router.post('/', verifyToken, insertPercel);
router.delete('/:id', verifyToken, deletePercel);

module.exports = router;
