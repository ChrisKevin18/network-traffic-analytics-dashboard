const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const PORT = 5000;

// Function to generate simulated traffic data
function generateTrafficData() {
    const browsing = Math.floor(Math.random() * 50);
    const streaming = Math.floor(Math.random() * 50);
    const downloads = Math.floor(Math.random() * 30);

    const total = browsing + streaming + downloads;

    const users = [];
    const count = Math.floor(Math.random() * 5) + 1;

    for (let i = 0; i < count; i++) {
        users.push({
            ip: `192.168.0.${Math.floor(Math.random() * 255)}`,
            usage: Math.floor(Math.random() * 20) + " Mbps"
        });
    }

    return {
        browsing,
        streaming,
        downloads,
        total,
        users
    };
}

// Socket connection
io.on("connection", (socket) => {
    console.log("Client connected");

    const interval = setInterval(() => {
        const data = generateTrafficData();
        socket.emit("trafficData", data);
    }, 2000);

    socket.on("disconnect", () => {
        console.log("Client disconnected");
        clearInterval(interval);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});