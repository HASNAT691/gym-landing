require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.send('Gym booking API is running.');
});

// Health check — lets you (or a client) verify at a glance whether this is
// running on a real database or the temporary in-memory fallback.
app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({ status: 'online', dbMode: connected ? 'mongodb' : 'memory' });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

function startServer() {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log('Connected to MongoDB');
      startServer();
    })
    .catch((err) => {
      console.warn('MongoDB connection failed, falling back to in-memory storage:', err.message);
      startServer();
    });
} else {
  console.warn('No MONGO_URI set — running in in-memory demo mode (data resets on restart).');
  startServer();
}
