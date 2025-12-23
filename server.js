const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
require('dotenv').config();

const { testConnection } = require('./config/database');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = socketIo(server, {
  cors: {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Make io accessible to routes
app.set('io', io);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// API Routes
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/drivers', require('./routes/drivers'));
app.use('/api/v1/rides', require('./routes/rides'));
app.use('/api/v1/payments', require('./routes/payments'));
app.use('/api/v1/settings', require('./routes/settings'));
app.use('/api/v1/admin', require('./routes/admin'));

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('✅ New client connected:', socket.id);

  // Driver location update
  socket.on('driver:location:update', async (data) => {
    const { driverId, latitude, longitude } = data;
    
    // Broadcast to riders tracking this driver
    socket.broadcast.emit(`driver:${driverId}:location`, {
      latitude,
      longitude,
      timestamp: new Date()
    });
  });

  // Driver status change (online/offline)
  socket.on('driver:status:change', async (data) => {
    const { driverId, isOnline, isAvailable } = data;
    
    // Update driver status in database
    // Broadcast availability to matching system
    socket.broadcast.emit('driver:status:updated', {
      driverId,
      isOnline,
      isAvailable
    });
  });

  // Ride request from user
  socket.on('ride:request', async (data) => {
    const { rideId, driverId } = data;
    
    // Notify specific driver
    io.emit(`driver:${driverId}:new_ride`, {
      rideId,
      timestamp: new Date()
    });
  });

  // Driver accepts ride
  socket.on('ride:accepted', async (data) => {
    const { rideId, userId } = data;
    
    // Notify user
    io.emit(`user:${userId}:ride_accepted`, {
      rideId,
      timestamp: new Date()
    });
  });

  // Ride status updates
  socket.on('ride:status:update', async (data) => {
    const { rideId, status, userId, driverId } = data;
    
    // Notify both user and driver
    io.emit(`ride:${rideId}:status`, {
      status,
      timestamp: new Date()
    });
    
    if (userId) {
      io.emit(`user:${userId}:ride_update`, { rideId, status });
    }
    
    if (driverId) {
      io.emit(`driver:${driverId}:ride_update`, { rideId, status });
    }
  });

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Test database connection
    await testConnection();
    
    // Start listening
    server.listen(PORT, () => {
      console.log(`
🚀 Congo Ride Backend Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Environment: ${process.env.NODE_ENV}
Port: ${PORT}
API Version: v1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Server running at: http://localhost:${PORT}
Health check: http://localhost:${PORT}/health
API Docs: http://localhost:${PORT}/api/v1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (error) => {
  console.error('Unhandled Rejection:', error);
  process.exit(1);
});

module.exports = { app, io };
