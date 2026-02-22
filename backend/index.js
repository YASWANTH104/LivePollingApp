const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

require('dotenv').config();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

const { connectToDB } = require('./utils/database');

const historyRoutes = require('./routes/history');

const registerPollSocketHandler = require('./socket/PollSocketHandler');

(async () => {
  await connectToDB();
})();

app.use('/history', historyRoutes);

registerPollSocketHandler(io);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server Started at PORT: ${PORT}`);
});
