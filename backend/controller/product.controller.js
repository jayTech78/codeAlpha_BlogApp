const productModel = require("../models/products.model");
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const addProduct = async (req, res) => {
  try {
    if(!req.file)
    {
      return res.send({
        status:false,
        message:"Image is required"
      })
    }
    // console.log(req)
    const uploadedImage = await cloudinary.uploader.upload(req.file.path);

    const productObj = {
      image: uploadedImage.secure_url,
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      quantity: req.body.quantity,
    };
    const newProduct = new productModel(productObj);
    await newProduct.save();

    res.send({
      status: true,
      message: "Product added Successfully"
    });
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to add product",
      error: error.message,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.body;
    let foundProduct = await productModel.findOne({ id });
    if (foundProduct) {
      res.send({
        status: true,
        foundProduct,
      });
      res.send({ status: false, message: "Product Not Found" });
    }
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to add product",
      error: error.message,
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await productModel.find();

    if (products.length === 0) {
      return res.send({
        status: false,
        message: "No Products Added"
      });
    }

    res.send({
      status: true,
      products
    });

  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to fetch products"
    });
  }
};


module.exports = {
  addProduct,
  getProductById,
  getProducts,
};