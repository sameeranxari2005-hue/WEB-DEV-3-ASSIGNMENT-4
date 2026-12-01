
const jwt = require("jsonwebtoken");

function setupChat(io) {

    // Authenticate Socket.IO connections using JWT
    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth.token;

            if (!token) {
                return next(new Error("Authentication required"));
            }

            socket.user = jwt.verify(token, process.env.JWT_SECRET);
            next();

        } catch (error) {
            next(new Error("Invalid or expired token"));
        }
    });

    io.on("connection", (socket) => {
        console.log("User connected:", socket.user.id);

        // Join chat room
        socket.on("joinRoom", (room) => {
            if (typeof room !== "string" || !room.trim()) return;

            socket.join(room);
            console.log(`${socket.user.id} joined ${room}`);
        });

        // Send and receive messages
        socket.on("chatMessage", (data) => {
            if (
                !data ||
                typeof data.room !== "string" ||
                typeof data.message !== "string" ||
                !data.room.trim() ||
                !data.message.trim()
            ) return;

            io.to(data.room).emit("chatMessage", {
                userId: socket.user.id,
                message: data.message,
                time: new Date()
            });
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.user.id);
        });
    });
}

module.exports = setupChat;
