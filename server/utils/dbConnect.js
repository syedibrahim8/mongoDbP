import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dbUri = process.env.DBURI

async function dbConnect(){
    try {
        await mongoose.connect(dbUri)
        console.log("DB connected...");
    } catch (error) {
        console.log(error);
    }
}
dbConnect();
