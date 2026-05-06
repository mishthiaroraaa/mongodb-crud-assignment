const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// Create Course
router.post("/", async (req, res) => {
  const course = new Course(req.body);
  const savedCourse = await course.save();
  res.json(savedCourse);
});

// Get Courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

module.exports = router;