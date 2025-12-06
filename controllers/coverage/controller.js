const { db } = require('../../config/db');
const coverageCollection = db.collection('coverage');

const getAllCoverage = async (req, res) => {
  const coverage = await coverageCollection.find().toArray();
  res.status(200).send(coverage);
};

module.exports = { getAllCoverage };
