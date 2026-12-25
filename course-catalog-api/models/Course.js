const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    courseCode: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    instructor: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true
    },

    level: {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced"],
        required: true
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },

    totalStudents: {
        type: Number,
        default: 0,
        min: 0
    },

    tags: {
        type: [String],
        default: []
    },

    isPublished: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;