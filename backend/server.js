import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongoDB.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from './routes/cartRoute.js'
import morgan from "morgan";
import orderRouter from "./routes/orderRoute.js";

// App Config
const app = express();
dotenv.config({ path: "./config.env" });
const port = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await connectDB();
        await connectCloudinary()
        app.listen(port, () => {
            console.log("Server started on port " + port);
        });
    } catch (error) {
        console.log(error.message)
    }
};
startServer()

// Middleware
app.use(express.json());
app.use(cors());

// API Endpoint
app.get("/", (req, res) => {
    res.send("API WORKING");
});
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)