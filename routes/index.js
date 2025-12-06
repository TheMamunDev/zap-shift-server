const express = require('express');
const router = express.Router();
const userRoutes = require('../routes/user/routes.js');
const coverageRoutes = require('../routes/coverage/routes.js');
const ridersRoutes = require('../routes/riders/routes.js');
const parcelsRoutes = require('../routes/percels/routes.js');
const paymentRoutes = require('../routes/payment/routes.js');

router.get('/', (req, res) => {
  res.send('Zap Shift Server is running!');
});

router.use('/users', userRoutes);
router.use('/coverage', coverageRoutes);
router.use('/riders', ridersRoutes);
router.use('/percels', parcelsRoutes);
router.use('/create-checkout-session', paymentRoutes);

module.exports = router;
