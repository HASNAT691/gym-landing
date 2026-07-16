const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Booking = require('../models/Booking');

// In-memory fallback storage — only used when MongoDB isn't connected.
// IMPORTANT: this resets every time the server restarts (e.g. Railway/Render
// redeploys or spins down). It exists purely so the live demo works instantly
// without waiting on database setup — it is NOT a substitute for a real DB
// once you're actually using this with a paying client.
let inMemoryBookings = [];

const isMongoConnected = () => mongoose.connection.readyState === 1;

// POST /api/bookings - create a new booking
router.post('/', async (req, res) => {
  try {
    const { name, phone, preferredClass, preferredTime, message } = req.body;

    if (!name || !phone || !preferredClass || !preferredTime) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, phone, preferredClass, and preferredTime.',
      });
    }

    if (isMongoConnected()) {
      const booking = new Booking({ name, phone, preferredClass, preferredTime, message });
      await booking.save();
      return res.status(201).json({ success: true, dbMode: 'mongodb', booking });
    }

    // Fallback: store in memory
    const mockBooking = {
      _id: `mock-${Date.now()}`,
      name,
      phone,
      preferredClass,
      preferredTime,
      message: message || '',
      createdAt: new Date(),
    };
    inMemoryBookings.unshift(mockBooking);
    return res.status(201).json({ success: true, dbMode: 'memory', booking: mockBooking });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/bookings - list all bookings, newest first
router.get('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const bookings = await Booking.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, dbMode: 'mongodb', count: bookings.length, bookings });
    }
    return res.status(200).json({
      success: true,
      dbMode: 'memory',
      count: inMemoryBookings.length,
      bookings: inMemoryBookings,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
