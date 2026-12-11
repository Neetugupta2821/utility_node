const Product = require('../Model/ProductSchema');
const Category = require('../Model/CategorySchema');

const productcreate = async (req, res) => {

    try {
        const { name, description, price, category, images, stock } = req.body;

        const categoryDoc = await Category.findOne({ name: category });
        if (!categoryDoc) {
            return res.status(400).json({ message: "Invalid category" });
        }
        // Product.find().populate("category")
        console.log("Request Body:", req.body); // Debugging line to check the request body
        const newproduct = new Product({ name, description, price, category: categoryDoc._id, images, stock });
        await newproduct.save();
        res.status(201).json({ message: "product created successfully" });
    }
    catch (error) {
        console.error(`Error creating product: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
}
const getAllProducts = async (req, res) => {
const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;
const price = Number(req.query.price);
    const maxLimit = 100; // Set a maximum limit to prevent excessive data retrieval
    if (limit > maxLimit) {
        return res.status(400).json({ message: `Limit cannot exceed ${maxLimit}` });
    }
    if (isNaN(page) || isNaN(limit) || page <= 0 || limit <= 0) {
        return res.status(400).json({ message: "Invalid page or limit values" });
    }

    try {
        const products = await Product.find().populate("category").skip((Number(page) - 1) * (Number(limit))).limit(Number(limit));
        res.status(200).json({
            products,
            meta: {
                page: Number(page),
                pageSize: Number(limit),
                totalItems: await Product.countDocuments(),
            
            }
        });
    }
    catch (error) {
        console.error(`Error fetching products: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
}
// getAllProducts(1, 5)
 
const getProductById = async (req, res) => {
    try {

        const productId = req.params.id;
        const product = await Product.findById(productId).populate("category");
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ product });
    }
    catch (error) {
        console.error(`Error fetching product: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
}
const UpdateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const { name, description, price, category, images, stock } = req.body;

        const categoryDoc = await Category.findOne({ name: category });
        if (!categoryDoc) {
            return res.status(400).json({ message: "Invalid category" });
        }
        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            { name, description, price, category: categoryDoc._id, images, stock },
            { new: true, runValidators: true }
        );
        res.status(200).json({ message: 'Product updated successfully', product: updatedProduct });

    } catch (error) {
        console.error(`Error updating product: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
}
// exports.product=product;
module.exports = { productcreate, getAllProducts, getProductById, UpdateProduct };