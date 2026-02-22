const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

require('dotenv').config();

const app = express();

// create http server
const server = http.createServer(app);

// upgrade the server to websocket
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Import MongoDB connection utility
const connectToDB = require('./utils/database');

// Import poll history routes
const historyRoutes = require('./routes/history');

// Import Socket.IO connection handler
const registerPollSocketHandler = require('./socket/PollSocketHandler');

// Connect to MongoDB
(async () => {
  await connectToDB();
})();

// Use poll history routes
app.use('/history', historyRoutes);

// Set up Socket.IO polling logic
registerPollSocketHandler(io);

// Start the server
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server Started at PORT: ${PORT}`);
});
