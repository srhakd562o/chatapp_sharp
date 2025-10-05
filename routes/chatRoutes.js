const express = require('express');
const router = express.Router();
const Message = require('../models/message.model');

router.get('/messages', async (req, res) => {
  const messages = await Message.findAll({ order: [['timestamp', 'ASC']] });
  res.json(messages);
});

router.post('/messages', async (req, res) => {
  const { username, content } = req.body;
  const message = await Message.create({ username, content });
  res.json(message);
});

module.exports = router;
