const { default: mongoose } = require("mongoose");
const Product = require("../models/Product");

const createProduct = async (req,res) =>{
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success:true,
            message:"Product Created Successfully...",
            data:product
        });
    } catch(error) {
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

const getAllProducts = async (req, res) => {
    try{
        const products = await Product.find();

        res.status(200).json({
            success:true,
            count:products.length,
            data:products
        })
    }catch(error) {
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

const getProductbyID = async (req,res) => {
    try{
        const product = await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product Not Found"
            })
        }

        res.status(200).json({
            success:true,
            data:product
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const updateProduct = async (req, res) => {
    try {   

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
        )

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully!",
            data: product
        });

    }catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const deleteProduct = async (req,res) => {
    try{

        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully!",
            data: product
        });

    }catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const getFilteredProducts = async (req, res) => {
    try {

        const { categories, minPrice, maxPrice, minQuantity } = req.query;

        const filter = {};

        if(categories){
            filter.category = {
                $in: categories.split(",").map(category.trim())
            };
        }

        if(minPrice || maxPrice){
            filter.price = {};

            if(minPrice){
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                filter.price.$lte = Number(maxPrice);
            }

        }

        if(minQuantity){
            filter.quantity = {
                $gte: Number(minQuantity)
            }
        }

        const products = await Product.find(filter)

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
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
    createProduct,
    getAllProducts,
    getProductbyID,
    updateProduct,
    deleteProduct,
    getFilteredProducts
};