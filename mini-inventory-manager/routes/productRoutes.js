const express = require("express");

const router = express.Router();

const { createProduct, getAllProducts, getProductbyID, updateProduct, deleteProduct, getFilteredProducts } = require("../controllers/productController");

router.post("/", createProduct);

router.get("/", getAllProducts);

router.get("/filter", getFilteredProducts);

router.get("/:id", getProductbyID);

router.patch("/:id", updateProduct);

router.delete("/:id", deleteProduct);


module.exports = router;