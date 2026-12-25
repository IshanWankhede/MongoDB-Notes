const express = require("express");

const router = express.Router();

const { createCourse, getAllCourses, getCourseById, updateCourse } = require("../controllers/courseController");

router.post("/", createCourse);

router.get("/", getAllCourses);

router.get("/:id", getCourseById);

router.patch("/:id", updateCourse);

module.exports = router;

