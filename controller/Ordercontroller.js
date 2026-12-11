const Cart = require('../Model/CartSchema')
const Order = require('../Model/OrderSchema');
const Ordercontroller = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            user: req.user._id
        }).populate('items.productId');

        console.log(cart, "cart")
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }
          if (cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }
        if (cart.items.some(item => !item.productId)) {
            return res.status(404).json({
                message: 'Product not found in cart'
            });
        }
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            productName: item.productId.name,
            quantity: item.quantity,
            price: item.productId.price

        }));

        const totalAmount = orderItems.reduce((total, item) => {
            return total + (item.quantity * item.price);
        }, 0);
        const status = "pending";
        const paymentStatus = "pending";
       
        const newOrder = await Order.create({
            user: req.user._id,
            items: orderItems,
            totalAmount,
            status,
            paymentStatus
        });
       
        return res.status(200).json({
            success: true,
            message: "Order created",
            user: req.user._id,
            items: orderItems,
            totalAmount,
            status,
            paymentStatus

        });


    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
module.exports = { Ordercontroller };