import userModel from "../models/userModel.js"
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: 60 * 60 * 24 * 365 })
}

// Route for user login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json({ success: false, message: "User doesn't exists" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (isMatch) {
            const token = createToken(user._id)
            return res.json({ success: true, token })
        }
        else {
            return res.json({ success: false, message: 'Incorrect Password' })
        }
    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: error.message })
    }
}

// Route for user register
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        // checking user already exists or not
        const exists = await userModel.findOne({ email })
        if (exists) {
            return res.json({ success: false, message: 'User already exists' })
        }
        // validating email format and strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: 'Please enter a valid email' })
        }
        if (password.length < 8) {
            return res.json({ success: false, message: 'Password must be more than 8 characters' })
        }
        // hash password
        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new userModel({
            name, email, password: hashPassword
        }) // ทำการสร้าง newUser โดยใช้ model userModel ลงใน memory
        const user = await newUser.save() // บันทึกลง mongoDB เมื่อบันทึกลง mongoDB จะได้ _id มา
        const token = createToken(user._id)
        return res.json({ success: true, token, message: 'Create new user complete' })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: error.message })
    }
}

// Route for Admin login
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({ email, password }, process.env.JWT_SECRET, { expiresIn: 60 * 60 * 24 * 365 })
            return res.json({ success: true, token })
        }
        else {
            return res.json({ success: false, message: 'Invalid Credentials' })
        }
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }

}

export { loginUser, registerUser, adminLogin }