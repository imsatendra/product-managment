const express = require("express");
const {
  createProduct,
  getAllProducts,
  updateProduct,
} = require("../controllers/productController");

const router = express.Router();

router.post("/", createProduct);

router.get("/", getAllProducts);

router.post("/:id" , updateProduct)

module.exports = router;
