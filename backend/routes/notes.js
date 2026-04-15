import express from "express";
import Note from "../models/Note.js";

const router = express.Router();

// GET
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// POST ✅ THIS IS WHAT YOU ARE MISSING
router.post("/", async (req, res) => {
  try {
    const note = await Note.create(req.body);// hello
    res.json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT
router.put("/:id", async (req, res) => {
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;