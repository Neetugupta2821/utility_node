const moongose = require('mongoose');
const orderSchema = new moongose.Schema({
    user: {
        type: moongose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        
    },
    items: [
        {
            productId: {
                type: moongose.Schema.Types.ObjectId,
                ref: 'Product',
                 required: true
            },
            productName: {
                type: String,
                required: true
            },
            quantity: {
                type: Number,
                min: 1,
                default: 1,
                required: true
            },
            price: {
                type:Number,
                required: true,
                min:0
            }
            
        },
       
    ],
    totalAmount:{type: Number, required: true,min:0 },
    status:{type: String, default: "pending" ,required: true,},
    paymentStatus:{type: String, default: "pending",required: true},

}, { timestamps: true });
module.exports = moongose.model('Order', orderSchema);