const mongoose = require("mongoose")
const productSchema = new mongoose.Schema(
    {
        name: String,
        price: Number,
        description: String,
        image: String,
        quantity: Number
    }
)

let productModel = mongoose.model("products", productSchema);
module.exports = productModel