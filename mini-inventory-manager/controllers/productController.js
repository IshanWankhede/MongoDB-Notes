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

module.exports = {
    createProduct
};