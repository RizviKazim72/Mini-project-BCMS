require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const authRoutes = require('./src/routes/auth.routes');
const applicationRoutes = require('./src/routes/application.routes');
const certificateRoutes = require('./src/routes/certificate.routes');
const app = express();

// CORS Configuration
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser and same-origin requests without origin header.
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'BCMS server is running',
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'bcms-server',
    timestamp: new Date().toISOString(),
  });
});

// Connect to database
connectDB();


// routing
app.use('/api/auth', authRoutes);
app.use('/api/application', applicationRoutes);
app.use('/api/certificate', certificateRoutes);

module.exports = app;