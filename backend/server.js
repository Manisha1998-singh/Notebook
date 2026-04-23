const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express(); // ✅ FIRST create app

// middleware
app.use(cors());
app.use(express.json());

// connect DB
mongoose
  .connect("mongodb://localhost:27017/notesApp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// model
const Note = require("./models/Note");

// routes
app.get("/", (req, res) => {
  res.send("API Running");
});

app.post("/notes", async (req, res) => {
  const note = new Note(req.body);
  await note.save();
  res.json(note);
});

app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
