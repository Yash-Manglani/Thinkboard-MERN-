import mongoose from "mongoose";
import dotenv from "dotenv";

const db_url = process.env.MONGODB_URI;


export const connectDB = async() => {

    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully");
    } 
    catch (error) {
        console.error("Error connecting to Database", error);
        process.exit(1);
    }

}