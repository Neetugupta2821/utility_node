const Category = require('../Model/CategorySchema');
const category = async (req, res) => {
    try {
        const { name } = req.body;
        const newCategory = new Category({ name });
        await newCategory.save();
        res.status(201).json({ message: "Category created successfully" });
    } catch (error) {
        console.error(`Error creating category: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};
module.exports = { category };