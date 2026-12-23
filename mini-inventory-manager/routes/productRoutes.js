const express = require("express");

const router = express.Router();

const { createProduct } = require("../controllers/productController");
//POST :- CreateProduct

router.post("/", createProduct);

module.exports = router;