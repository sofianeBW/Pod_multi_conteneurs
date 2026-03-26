// app.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const LOG_DIR = '/var/log/app';
const LOG_FILE = path.join(LOG_DIR, 'app.log');

// Écriture de logs toutes les 5 secondes
setInterval(() => {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    level: 'info',
    message: 'heartbeat',
    pid: process.pid
  }) + '\n';
  fs.appendFileSync(LOG_FILE, entry);
}, 5000);

// Endpoint liveness probe
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Endpoint readiness probe
app.get('/ready', (req, res) => {
  // Vérifie que le répertoire de logs est accessible
  if (fs.existsSync(LOG_DIR)) {
    res.json({ status: 'ready' });
  } else {
    res.status(503).json({ status: 'not ready' });
  }
});

app.listen(3000, () => console.log('App running on port 3000'));