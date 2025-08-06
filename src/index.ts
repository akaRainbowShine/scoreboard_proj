import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import scoreRoutes from './routes/score';
import path from 'path';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Make io available in routes via req.app.get('io')
app.set('io', io);

app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/score', scoreRoutes);

// Socket.IO connection
io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
