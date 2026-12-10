const express = require("express");
const router = express.Router();
const {Users} = require("../Models/user.model");


router.post("/create", async(req, res)=> {
    try {
       const {name, userName, emailId, password} = req.body;
       const user = await Users.create({
        name,
        userName,
        emailId,
        password
       })
       res.status(201).json({
          msg:"user created successfully",
          user
       })
    } 
    catch (error) {
        res.status(400).json({
            msg:error.message
        })    
    }
});


router.get("/fetch", async(req, res)=>{
    try {
        const users = await Users.find();
         res.status(200).json({
            users
         })
        
    } catch (error) {
        res.status(500).json({
            msg:error.message
        })
    }
});


















    module.exports={
    UserRouter:router
   }
        