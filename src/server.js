// src/server.js
import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { config } from './config/index.js';

const PORT = config.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
