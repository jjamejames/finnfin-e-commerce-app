import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {
    const { token } = req.headers
    try {
        if (!token) {
            return res.json({ success: false, message: 'Not Authorized Log In Again' })
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)
        req.body.userId = token_decode.id // add payload ชื่อ userId ลงไปโดยมีค่าเป็น id ของ user นั้นๆ
        // console.log(token_decode.id)
        next()
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}
export default authUser