const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/todo");

// Schema
const Task = mongoose.model("Task", {
  task: String,
  completed: { type: Boolean, default: false }
});

// Add task
app.post("/add", async (req, res) => {
  let newTask = new Task({ task: req.body.task });
  await newTask.save();
  res.send("Task added");
});

// Get tasks
app.get("/tasks", async (req, res) => {
  let tasks = await Task.find();
  res.json(tasks);
});

// Delete task
app.delete("/delete/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// Mark complete
app.put("/complete/:id", async (req, res) => {
  let task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.send("Updated");
});

app.listen(5000, () => console.log("Server running on port 5000"));