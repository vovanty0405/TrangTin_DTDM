import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        await mongoose.connect(
            "mongodb+srv://admin:admin123@cluster0.zcn6uzv.mongodb.net/dev?appName=Cluster0"
    );

        console.log("Liên kết CSDL thành công")
    } catch (error) {
        console.error("Lỗi khi kết nối CSDL", error)
    }
}