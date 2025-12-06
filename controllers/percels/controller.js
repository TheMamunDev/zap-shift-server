const { ObjectId } = require('mongodb');
const { db } = require('../../config/db');
const percelsCollection = db.collection('percel');

const getAllPercels = async (req, res) => {
  const query = {};
  const { email } = req.query;
  if (email) {
    query.senderEmail = email;
  }
  console.log(query);
  const parcels = await percelsCollection.find(query).toArray();
  res.status(200).send(parcels);
};

const insertPercel = async (req, res) => {
  const percel = req.body;
  if (req.decoded_email !== percel.senderEmail) {
    return res.status(403).send({ message: 'forbidden access' });
  }
  const data = { ...percel, createdAt: new Date() };

  const result = await percelsCollection.insertOne(data);
  res.status(201).send(result);
};

const deletePercel = async (req, res) => {
  const id = req.params.id;
  const query = { _id: new ObjectId(id) };
  console.log(query);

  const result = await percelsCollection.deleteOne(query);
  res.send(result);
};

module.exports = { getAllPercels, insertPercel, deletePercel };
