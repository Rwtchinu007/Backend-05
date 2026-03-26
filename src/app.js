// creating server and config server
const express = require("express");
const app = express();
app.use(express.json());

const notes = [];

// POST Notes
app.post("/notes", (req, res) => {
  console.log(req.body);
  notes.push(req.body);
  //   201 means successfully created
  res.status(201).json({
    message: "Note created successfully",
  });
});

// GET Notes
app.get("/notes", (req, res) => {
  // 200 means successfully fetched
  res.status(200).json({
    notes: notes,
  });
});

// DELETE Notes
app.delete("/notes/:index", (req, res) => {
  delete notes[req.params.index];
  res.status(204).json({
    message: "Note deleted successfully",
  });
});

// PATCH Notes
app.patch("/notes/:index", (req, res) => {
  notes[req.params.index].description = req.body.description;
  res.status(200).json({
    message: "Note updated successfully",
  });
});

module.exports = app;
