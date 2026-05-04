const express = require('express');
const cors = require('cors');
const { initDb } = require('./db/database');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/students', studentRoutes);

// Initialize DB then start server
initDb().then(() => {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server live at http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("Failed to connect to Turso:", err);
});