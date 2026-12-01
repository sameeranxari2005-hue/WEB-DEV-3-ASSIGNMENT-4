
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Listen for note creation
eventEmitter.on("noteCreated", (note) => {
    console.log("New Note Created!");
    console.log("Note Title:", note.title);
    console.log("Created By:", note.userId);
});

module.exports = eventEmitter;
