const express = require('express');
const router = express.Router();

router.get('/api/status', (req, res) => {
  res.json({ status: 'OK', message: 'API is running' });
});

router.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from sandbox-api.de!', timestamp: new Date() });
});

module.exports = router;
