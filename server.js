const app = require('./src/app'); // Imports your Express configuration
const http = require('http');
const socketio = require('socket.io');

const PORT = process.env.PORT || 3000;


const server = http.createServer(app);

const io = socketio(server, {
    cors: {
        origin: "*", // Adjust this later for security
        methods: ["GET", "POST"]
    }
});


io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("send-location", (data) => {
        console.log("recived location", data)
        io.emit('recive-location', {id: socket.id, ...data})
    })

    // You can handle real-time device tracking events here
    socket.on('disconnect', () => {
        io.emit('user-disconnected', socket.id)
        console.log(`User disconnected: ${socket.id}`);
    });
});


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);
});