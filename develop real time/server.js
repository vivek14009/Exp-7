const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// Use CORS for development
app.use(cors());
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

let messages = [];

io.on('connection', (socket) => {
  console.log('A user connected');

  // Send existing messages to new user
  socket.emit('chat history', messages);

  // Receive message from client
  socket.on('send message', (msg) => {
    messages.push(msg);
    io.emit('receive message', msg); // Broadcast to all clients
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Socket.io server running at http://localhost:${PORT}/`);
});
