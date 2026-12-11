const Cart = require('../Model/CartSchema')
const Product = require('../Model/ProductSchema')

const Cartcontroller = async (req, res) => {
    try {
        const user = req.user._id;
        const { productId, quantity } = req.body;
        const product = await Product.findById(productId)
        if (!product) {
            return res.status(404).json({ message: "product is not exist" })
        }
        const cardIs = await Cart.findOne({ user: user })
        if (!cardIs) {
            if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity > product.stock || !Number.isInteger(quantity) || quantity <= 0) {
                return res.status(400).json({ message: "Insufficient stock" })
            }
            const createcard = new Cart({ user: user, items: [{ productId, quantity }] });
            await createcard.save();
            return res.status(200).json({
                success: true,
                message: "card created",
                user: user,
                items: [{ productId: productId, quantity: quantity }]

            });
        } else {
            const itemIndex = cardIs.items.findIndex(p => p.productId.toString() === productId)
            console.log(itemIndex, "itemIndex")

            if (itemIndex > -1) {
                let productItem = cardIs.items[itemIndex];
                if (
                    typeof quantity !== 'number' ||
                    !Number.isInteger(quantity) ||
                    quantity <= 0
                ) {
                    return res.status(400).json({
                        message: "Invalid quantity"
                    });
                }
                productItem.quantity += Number(quantity);

                if (productItem.quantity > product.stock) {
                    return res.status(400).json({
                        message: "Insufficient stock"
                    });
                }
                cardIs.items[itemIndex] = productItem

            } else {
                if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity > product.stock || !Number.isInteger(quantity) || quantity <= 0) {
                    return res.status(400).json({
                        message: "Insufficient stock"
                    });
                }
                cardIs.items.push({ productId, quantity })
            }
            await cardIs.save();
            return res.status(201).send(cardIs);
        }


    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}
module.exports = { Cartcontroller };