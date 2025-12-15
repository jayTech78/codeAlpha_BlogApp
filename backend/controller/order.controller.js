const orderModel = require('../models/orders.model')

const addOrder = async (req, res) =>
{
    try {
        const {userId, cart} = req.body

        if(!Array.isArray(cart) || cart.length === 0)
        {
            res.send({status:false, message: "Cart is emmpty"})
        }

        let totalPrice = 0
        cart.forEach(item => {
            totalPrice += item.price * item.quantity
        });

        const orderObj = {
            userId,
            items:cart,
            totalPrice,
            createdAt:new Date()
        }

        const newOrder  = new orderModel(orderObj)
        await newOrder.save();
        res.send({
            status:true,
            message: "Order Added Successfully",
            data:newOrder
        })
    } catch (error) {
        console.log(error);
        res.send({
            status: false,
            message: "Failed to add order",
            error: error.message
        });
    }
}
// const addOrder = async (req, res) =>
// {
//     try {
//         let cart = []
//         cart.push(req.body)
    
//         const totalPrice = 0
//         let orderObj = {}
    
//         for (let index = 0; index < cart.length; index++) {
//             const element = array[index];
//             totalPrice +=element.price*element.quantity
//             {... orderObj, element}
//         }
//         let orderform  = new orderModel(orderObj)
//         await orderform.save()
//         res.send({
//             status:true,
//             message:"Order Added Successfully"
//         })
//     } catch (error) {
//         console.log(error);
//         res.send({
//             status: false,
//             message: "Failed to add order",
//             error: error.message
//         });
//     }
// }
module.exports = {
    addOrder
}