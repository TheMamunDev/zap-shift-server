require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const apiRoutes = require('./routes');
const admin = require('firebase-admin');


const app = express();
const port = process.env.PORT || 3000;

const decoded = Buffer.from(process.env.FIREBASE_ADMIN, 'base64').toString(
  'utf8'
);
const serviceAccount = JSON.parse(decoded);
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

app.use(cors());
app.use(express.json());

const main = async () => {
  try {
    await connectDB();
    app.use('/api', apiRoutes);

    app.listen(port, () => {
      console.log(`Zap shift running at ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

main();
