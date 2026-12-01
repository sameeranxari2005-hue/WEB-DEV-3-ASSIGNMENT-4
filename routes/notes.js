
const express = require("express");
const { ObjectId } = require("mongodb");

const authMiddleware = require("../middleware/authMiddleware");
const eventEmitter = require("../utils/eventEmitter");

const router = express.Router();

// CREATE NOTE
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const notes = req.app.locals.db.collection("notes");

        const newNote = {
            title,
            content,
            userId: req.user.id,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await notes.insertOne(newNote);

        // Emit noteCreated event
        eventEmitter.emit("noteCreated", {
            title,
            userId: req.user.id
        });

        res.status(201).json({
            message: "Note created successfully",
            noteId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create note",
            error: error.message
        });
    }
});

// READ ALL NOTES
router.get("/", authMiddleware, async (req, res) => {
    try {
        const notes = req.app.locals.db.collection("notes");

        const userNotes = await notes.find({
            userId: req.user.id
        }).toArray();

        res.status(200).json(userNotes);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch notes",
            error: error.message
        });
    }
});

// UPDATE NOTE
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const notes = req.app.locals.db.collection("notes");

        const result = await notes.updateOne(
            {
                _id: new ObjectId(id),
                userId: req.user.id
            },
            {
                $set: {
                    title,
                    content,
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update note",
            error: error.message
        });
    }
});

// DELETE NOTE
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const notes = req.app.locals.db.collection("notes");

        const result = await notes.deleteOne({
            _id: new ObjectId(id),
            userId: req.user.id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete note",
            error: error.message
        });
    }
});

module.exports = router;
