import express from 'express'
import { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus,verifyStripe,verifyRazorpay } from '../controllers/orderController.js'
import authUser from '../middleware/authUser.js'
import adminAuth from '../middleware/adminAuth.js'

const orderRouter = express.Router()

// Admin Feature
orderRouter.route('/list').post(adminAuth, allOrders)
orderRouter.route('/status').post(adminAuth, updateStatus)

// Payment Feature
orderRouter.route('/place').post(authUser,placeOrder)
orderRouter.route('/stripe').post(authUser,placeOrderStripe)
orderRouter.route('/razorpay').post(authUser,placeOrderRazorpay)

// User Feature
orderRouter.route('/userorders').post(authUser,userOrders)

// verify payment
orderRouter.route('/verifyStripe').post(authUser,verifyStripe)
orderRouter.route('/verifyRazorpay').post(authUser,verifyRazorpay)


export default orderRouter