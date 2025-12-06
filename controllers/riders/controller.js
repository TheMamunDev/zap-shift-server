const { db } = require('../../config/db');
const ridersCollection = db.collection('riders');

const insertRider = async (req, res) => {
  const rider = req.body;
  rider.createdAt = new Date();
  rider.status = 'pending';
  if (req.decoded_email !== rider.email) {
    return res.status(403).send({ message: 'forbidden access' });
  }
  const existingRider = await ridersCollection.findOne({ email: rider.email });
  if (existingRider) {
    return res.status(400).send(existingRider);
  }
  const result = await ridersCollection.insertOne(rider);
  res.status(201).send(result);
};

module.exports = {
  insertRider,
};
