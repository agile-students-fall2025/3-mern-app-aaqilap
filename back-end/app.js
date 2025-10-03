require('dotenv').config({ silent: true }); // load .env

const express = require('express');        // CommonJS import style!
const morgan  = require('morgan');         // request logging
const cors    = require('cors');           // CORS
const mongoose = require('mongoose');

const app = express();

// middleware
app.use(morgan('dev', { skip: (req, res) => process.env.NODE_ENV === 'test' }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// connect to database
mongoose
  .connect(`${process.env.DB_CONNECTION_STRING}`)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(`Failed to connect to MongoDB: ${err}`));

// models
const { Message } = require('./models/Message');
const { User }    = require('./models/User');

// routes
app.get('/messages', async (req, res) => {
  try {
    const messages = await Message.find({});
    res.json({ messages, status: 'all good' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err, status: 'failed to retrieve messages from the database' });
  }
});

app.get('/messages/:messageId', async (req, res) => {
  try {
    const messages = await Message.find({ _id: req.params.messageId });
    res.json({ messages, status: 'all good' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err, status: 'failed to retrieve messages from the database' });
  }
});

app.post('/messages/save', async (req, res) => {
  try {
    const message = await Message.create({
      name: req.body.name,
      message: req.body.message,
    });
    return res.json({ message, status: 'all good' });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err, status: 'failed to save the message to the database' });
  }
});

// 🔹 ADDed: About Us JSON route (required for the assignment)
app.get('/api/about', (req, res) => {
  res.json({
    name: 'Aaqila Patel',
    title: 'CS + Math @ NYU',
    imageUrl: process.env.ABOUT_IMAGE_URL || 'http://localhost:7002/me.jpg',
    paragraphs: [
      'Hi! I’m Aaqila Patel, and I am a senior who enjoys building human-centered tech.',
      'I’ve worked across data, CI/CD, and product, and I’m interested in exploring Technical Product Management.',
      'Beyond class, I enjoy reading, hiking, playing volleyball, running, shopping, and taking film!'
    ]
  });
});

module.exports = app; 

