import express from 'express'
import { getUserCart,addToCart,updateCart } from '../controllers/cartController.js'
import authUser from '../middleware/authUser.js'

const cartRouter = express.Router()
cartRouter.route('/add').post(authUser,addToCart)
cartRouter.route('/get').post(authUser,getUserCart)
cartRouter.route('/update').post(authUser,updateCart)

export default cartRouter