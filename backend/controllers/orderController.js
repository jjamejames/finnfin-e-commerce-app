import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js'
import Stripe from 'stripe'
import razorpay from 'razorpay'
import dotenv from "dotenv";
dotenv.config({ path: "./config.env" });

// global variable
const currency = 'thb'
const deliveryCharge = 50

// gateway initialize
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

// Placing Order using COD Method
const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body
        const orderData = {
            address,
            userId,
            items,
            amount,
            paymentMethod: 'COD',
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId, { cartData: {} }) // เมื่อกด placeOrder set cartData เป็น empty obj
        res.json({ success: true, message: 'Order Placed' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// Placing Order using Stripe Method
const placeOrderStripe = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body
        const { origin } = req.headers // ดึง URL ที่ส่งมา เช่น http://localhost:3000
        const orderData = {
            address,
            userId,
            items,
            amount,
            paymentMethod: 'Stripe',
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        const line_items = items.map((item) => ({ // สร้าง line item สำหรับส่งข้อมูลให้ stripe
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }))
        line_items.push({ // เพิ่มค่าขนส่งไปด้วย
            price_data: {
                currency: currency,
                product_data: {
                    name: "Delivery Charged"
                },
                unit_amount: deliveryCharge * 100
            },
            quantity: 1
        })
        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`, // ถ้าจ่ายเสร็จแล้วจะ redirect กลับไป URL นี้ พร้อมส่ง orderId ไปด้วย
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,// ถ้ากดยกเลิกการจ่ายก็จะ redirect กลับไป URL นี้
            line_items, //ส่งข้อมูลตะกร้าสินค้าให้ Stripe
            mode: 'payment',
        })
        res.json({ success: true, session_url: session.url }) // ส่ง url สำหรับชำระเงินไป
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}
// verify Stripe
const verifyStripe = async (req, res) => {
    const { orderId, success, userId } = req.body
    try {
        if (success === 'true') { // success นี้ได้จาก param ที่ส่งมาจาก frontend จึงเป็น string
            await orderModel.findByIdAndUpdate(orderId, { payment: true })
            await userModel.findByIdAndUpdate(userId, { cartData: {} })
            res.json({ success: true, message: 'Payment Successful' })
        }
        else {
            await orderModel.findByIdAndDelete(orderId)
            res.json({ success: false, message: 'Payment Fail' })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}
// Placing Order using Razorpay Method
const placeOrderRazorpay = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body
        const orderData = {
            address,
            userId,
            items,
            amount,
            paymentMethod: 'Razorpay',
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        const options = {
            amount: Math.round(amount * 100 ),
            currency: 'THB',
            receipt: newOrder._id.toString(), // ส่ง orderId เข้าไป ในที่นี้คือ order ที่พึ่งสร้างข้างบน

        }
        razorpayInstance.orders.create(options, (error, order) => { // สร้าง order
            if (error) {
                console.log(error)
                return res.json({ success: false, message: error })
            }
            res.json({ success: true, order })
        })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// Verify razorpay
const verifyRazorpay = async (req, res) => {
    try {
        const { razorpay_order_id, userId } = req.body
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
        if (orderInfo.status === 'paid') {
            await orderInfo.findByIdAndUpdate(orderInfo.receipt, { payment: true })
            await userModel.findByIdAndUpdate(userId, { cartData: {} })
            res.json({ success: true, message: 'Payment Successful' })
        }
        else {
            res.json({ success: false, message: 'Payment Fail' })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// All Order Data For Admin Panel
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({ success: true, orders })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// User Order Data For Frontend
const userOrders = async (req, res) => {
    try {
        const { userId } = req.body
        const orders = await orderModel.find({ userId })
        res.json({ success: true, orders })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// Update Order Status From Admin Panel
const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body
        await orderModel.findByIdAndUpdate(orderId, { status })
        res.json({ success: true, message: 'Status Updated' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}


export {
    placeOrder,
    placeOrderStripe,
    placeOrderRazorpay,
    allOrders,
    userOrders,
    updateStatus,
    verifyStripe,
    verifyRazorpay
}