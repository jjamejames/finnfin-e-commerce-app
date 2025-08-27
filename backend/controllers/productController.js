import { v2 as cloudinary } from 'cloudinary'
import productModel from '../models/productModel.js'

// function for add Product
const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, sizes, subCategory, bestseller } = req.body
        const image1 = req.files.image1 && req.files.image1[0] // ถ้าไม่มีเป็น undefined
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]
        const images = [image1, image2, image3, image4].filter((item) => item !== undefined)
        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' }) // upload รูปจาก path ของแต่ละตัวโดยบอก cloudinary ว่าเป็น type image เพื่อจะได้จัดการเก็บได้ถูกวิธี
                return result.secure_url
            })
        )
        const productData = {
            name,
            description,
            price: Number(price),
            category,
            sizes: JSON.parse(sizes),
            subCategory,
            bestseller: bestseller === 'true' ? true : false,
            image: imagesUrl,
            date: Date.now()
        }
        const product = new productModel(productData)
        await product.save()
        console.log(productData)
        // console.log(images)
        // console.log(imagesUrl)
        return res.json({ success: true, message: 'Product Added' })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

// function for list product
const listProduct = async (req, res) => {
    try {
        const products = await productModel.find({}) // get all product
        return res.json({ success: true, products })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

// function for removing product
const removeProduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id)
        return res.json({ success: true, message: 'Product Removed' })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

// function for single product info
const singleProduct = async (req, res) => {
    try {
        const { productId } = req.body
        const product = await productModel.findById(productId)
        return res.json({ success: true, product })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export { addProduct, listProduct, removeProduct, singleProduct }
