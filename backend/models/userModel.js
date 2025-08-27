import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} }
}, { minimize: false }) // กำหนดให้เมื่อ cartData หรือ field ไหนก็ตามที่เป็น object แล้วถูกบันทึกข้อมูลเป็น object ว่างถ้าไม่ minimize false field นั้นจะไม่ถูกบันทึกเข้าไป แต่ถ้า minimize false field นั้นจะถูกบันทึกเป็น empty Obj

const userModel = mongoose.models.user || mongoose.model('user',userSchema)

export default userModel