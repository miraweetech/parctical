import express from "express";
import auth from "../Middleware/auth.js";
import Item from "../Models/Item.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
    try {
        const { title, description } = req.body;
        const item = new Item({ title, description, owner: req.user.id });
        await item.save();
        res.status(201).json(item);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// Get all items for logged in user
router.get("/", auth, async (req, res) => {
    try {
        const items = await Item.find({ owner: req.user.id }).sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// Get one
router.get("/:id", auth, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: "Not found" });
        if (item.owner.toString() !== req.user.id) return res.status(403).json({ message: "Forbidden" });
        res.json(item);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// Update
router.put("/:id", auth, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: "Not found" });
        if (item.owner.toString() !== req.user.id) return res.status(403).json({ message: "Forbidden" });

        item.title = req.body.title ?? item.title;
        item.description = req.body.description ?? item.description;
        await item.save();
        res.json(item);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// Delete
router.delete("/:id", auth, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: "Not found" });
        if (item.owner.toString() !== req.user.id) return res.status(403).json({ message: "Forbidden" });

        await item.deleteOne();
        res.json({ message: "Deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

export default router;
