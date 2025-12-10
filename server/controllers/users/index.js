import express from "express";
import bcrypt from "bcrypt";
import userModel from "../../models/User/User.js";
const router = express.Router();

router.get("/getall",async (req,res)=>{
    try {
        let allUsers = await userModel.find();
        console.log(allUsers);
        res.status(200).json({users:allUsers.length})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})

router.post("/register",async (req,res)=>{
    try {
        let userInput = req.body;
        userInput.password = await bcrypt.hash(userInput.password,10);
        userInput.gender = userInput.gender.toLowerCase()
        await userModel.create(userInput);
        res.status(200).json({msg:"User Registered Successfully"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})

router.get("/:id",async (req,res)=>{
    try {
        const user = await userModel.findById(req.params.id)
        if (!user) return res.status(404).json({ msg: "User not found" });
        res.status(200).json({ success: true, user });
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})        
    }
})

router.get("/email/:email",async (req,res)=>{
    try {
        const user = await userModel.findOne({email:req.params.email});
        if(!user) return res.status(404).json({msg:"User not found"});
        res.status(200).json({user})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})    
    }
})

router.post("/:id", async(req,res)=>{
    try {
        const user = await userModel.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!user) return res.status(404).json({msg:"User not found"})
        res.status(200).json({user})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})      
    }
})



export default router;