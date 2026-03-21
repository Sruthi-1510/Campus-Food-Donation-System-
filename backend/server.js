const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes (you'll uncomment these as you build them)
app.use('/api/auth', require('./routes/Auth.js'));
app.use('/api/donations', require('./routes/donations'));
// app.use('/api/requests', require('./routes/requests'));
// app.use('/api/admin', require('./routes/admin'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const cron = require('node-cron');
const Donation = require('./models/Donation');

// Runs every 10 minutes, marks expired food automatically
cron.schedule('*/10 * * * *', async () => {
  try {
    const result = await Donation.updateMany(
      { expiryTime: { $lt: new Date() }, status: 'available' },
      { status: 'expired' }
    );
    if (result.modifiedCount > 0) {
      console.log(`${result.modifiedCount} donation(s) marked as expired`);
    }
  } catch (err) {
    console.log('Cron error:', err.message);
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log('Server running on port 5000');
});
