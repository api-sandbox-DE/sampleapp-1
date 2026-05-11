const express = require('express');
const path = require('path');
const apiRoutes = require('./api/routes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware to log requests (optional, helpful for debugging)
app.use((req, res, next) => {
  const host = req.get('host') || '';
  // console.log(`Request: ${req.method} ${req.url} Host: ${host}`);
  next();
});

// 1. Handle requests for sandbox-api.de
app.use((req, res, next) => {
  const host = req.get('host') || '';
  if (host.startsWith('sandbox-api.de')) {
    return apiRoutes(req, res, next);
  }
  next();
});

// 2. Handle requests for api-sandbox.de (and others like localhost)
// Serve static frontend files for the application domain
app.use(express.static(path.join(__dirname, 'public')));

// 3. Fallback for API calls from the frontend (if on same domain or for testing)
// This allows the frontend to call /api/... even if it's on api-sandbox.de
app.use((req, res, next) => {
  const host = req.get('host') || '';
  if (!host.startsWith('sandbox-api.de')) {
    return apiRoutes(req, res, next);
  }
  next();
});

// 4. Default home page if nothing else matched
app.get('/', (req, res) => {
  const host = req.get('host') || '';
  res.send(`Welcome! You are visiting from ${host}. Please use api-sandbox.de for the app or sandbox-api.de for the API.`);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
