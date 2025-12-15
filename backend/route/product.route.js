const express = require("express")
const router = express.Router()
const { addProduct, getProducts } = require("../controller/product.controller");
const upload = require("../middleware/upload")

router.post("/addProduct" ,upload.single("image"), addProduct);
// router.get("/getProducts/:id", getProducts)
router.get("/getProducts",getProducts)

module.exports = router