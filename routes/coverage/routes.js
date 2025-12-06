const express = require('express');
const router = express.Router();

const { getAllCoverage } = require('../../controllers/coverage/controller.js');

router.get('/', getAllCoverage);

module.exports = router;
