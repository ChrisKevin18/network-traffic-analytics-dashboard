const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

const PORT = 5000;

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

io.on("connection", (socket) => {
    console.log("Client connected");

    setInterval(() => {
        const data = generateTrafficData();
        socket.emit("trafficData", data);
    }, 2000);
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});