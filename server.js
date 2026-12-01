
require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/database");

const authRoutes = require("./routes/auth");
const notesRoutes = require("./routes/notes");
const adminRoutes = require("./routes/admin");

const setupChat = require("./socket/chat");

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Configure real-time chat
setupChat(io);

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Secure Connect Platform API is running!"
    });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/admin", adminRoutes);

// Start server
async function startServer() {
    try {
        const db = await connectDB();
        app.locals.db = db;

        const PORT = process.env.PORT || 5001;

        server.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
            console.log("Socket.IO chat is ready!");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
