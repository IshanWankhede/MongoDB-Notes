const Course = require("../models/Course");

const createCourse = async (req, res) => {
    try{

        const course = await Course.create(req.body);

         res.status(201).json({
            success: true,
            message: "Course created successfully!",
            data: course
        });

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();

        res.status(200).json({
            success: true,
            count: courses.length,
            data: courses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            data: course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Course updated successfully!",
            data: course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Course deleted successfully!",
            data: course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getFilteredCourses = async (req,res) => {
    try {
        const {level, category, minPrice, maxPrice, instructor, minRating} = req.query;

        const filter = {};

        if(level){
            filter.level = level;
        }

        if(category){
            filter.category = category;
        }

        if(minPrice || maxPrice){
            filter.price = {};

            if(minPrice){
                filter.price.$gte = Number(minPrice);
            }

            if(maxPrice){
                filter.price.$lte = Number(maxPrice);
            }
        }

        if(instructor){
            filter.instructor = instructor;
        }

        if(minRating){
            filter.rating = {
                $gte:Number(minRating)
            };
        }

        const courses = await Course.find(filter);

        res.status(200).json({
            success: true,
            count: courses.length,
            data: courses
        });
    }
    catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    getFilteredCourses
};

