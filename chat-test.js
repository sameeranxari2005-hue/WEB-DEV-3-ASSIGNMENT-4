
const { io } = require("socket.io-client");

const token = process.env.TOKEN;

if (!token) {
    console.error("JWT token missing");
    process.exit(1);
}

const options = {
    auth: { token }
};

const user1 = io("http://localhost:5001", options);
const user2 = io("http://localhost:5001", options);

let connected = 0;

user2.on("chatMessage", (data) => {
    console.log("CHAT TEST PASSED!");
    console.log("Received message:", data.message);

    user1.disconnect();
    user2.disconnect();
});

[user1, user2].forEach((client) => {
    client.on("connect", () => {
        connected++;

        client.emit("joinRoom", "assignment-room");

        if (connected === 2) {
            setTimeout(() => {
                user1.emit("chatMessage", {
                    room: "assignment-room",
                    message: "Hello from Secure Connect!"
                });
            }, 500);
        }
    });

    client.on("connect_error", (error) => {
        console.error("Connection failed:", error.message);
    });
});

setTimeout(() => {
    if (user1.connected || user2.connected) {
        console.log("Chat test timed out.");
        user1.disconnect();
        user2.disconnect();
        process.exit(1);
    }
}, 5000);
