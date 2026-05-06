const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// Create Student
router.post("/", async (req, res) => {
  const student = new Student(req.body);
  const savedStudent = await student.save();
  res.json(savedStudent);
});

// Get Students with Courses
router.get("/", async (req, res) => {
  const students = await Student.find().populate("courses");
  res.json(students);
});

module.exports = router;