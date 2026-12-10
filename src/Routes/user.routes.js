const express = require("express");
const router = express.Router();
const {Users} = require("../Models/user.model");
const bcrypt = require("bcrypt");


router.post("/create", async(req, res)=> {
    try {
       const {name, userName, emailId, password} = req.body;

       
       if(!name || !userName || !emailId || !password )
        return res.status(400).json({msg:"All fields are compulsory"});

       const hashedPassword = await bcrypt.hash(password,10);

       //console.log(password, hashedPassword)

       const user = await Users.create({
        name,
        userName,
        emailId,
        password : hashedPassword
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
        
    } 
    catch (error) {
        res.status(500).json({
            msg:error.message
        })
    }
});


router.get("/:id", async(req, res)=>{
    try {
        const {id} = req.params;
        const userdata = await Users.findById(id);
        res.status(200).json({
            userdata
        })    
    } 
    catch (error) {
        res.status(200).json({
            msg:error.message
        })    
    }
});


router.get("/", async(req, res)=>{
   try {
    const {name, userName, emailId} = req.query;
    const filter = {};
    if(name) filter.name = name;
    if(userName) filter.userName = userName;
    if(emailId) filter.emailId = emailId;

    const userData = await Users.find(filter);
    res.status(200).json({
        userData
    })
    
   } 
   catch (error) {
       res.status(500).json({
          msg:error.message
       }) 
   }
});


router.put("/update/:id", async(req, res)=>{
   try {
    
    const {id} = req.params;
    const {name, userName, emailId, password} = req.body;

    if(!name || !userName || !emailId || !password)
        return res.status(400).json({msg:"All fields are compulsary for update"});

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const updatedUser = await Users.findByIdAndUpdate(id, {name, userName, emailId, password:hashedPassword}, {returnDocument:"after", runValidators:true});
    
    if(!updatedUser)
        return res.status(404).json({msg:"User not found"});

    res.status(200).json({
        msg:"User updated successfully",
        updatedUser
    });

   }
    catch (error) {
        res.status(400).json({
            msg:error.message
        }); 
   } 

});


router.put("/update/", async(req, res)=>{
    try {
        const {name:currentName} = req.query;
        const {name, userName, emailId, password} = req.body;

        if(!name || !userName || !emailId || !password)
            return res.status(400).json({msg:"All fields are rquired for update"});

        const hashedPassword = await bcrypt.hash(password, 10);

        const updateUser = await Users.findOneAndUpdate({name:currentName}, {name, userName, emailId, password:hashedPassword}, {returnDocument:"after", runValidators:true});
        if(!updateUser)
            return res.status(404).json({msg:"User not exist"});

        res.status(200).json({
            msg:"User data updated",
            updateUser
        })    
    } 
    catch (error) {
        res.status(500).json({
            msg:error.message
        })    
    }

});


router.patch("/", async(req, res)=>{
   try {
     const {id} = req.params;
    const {name, userName, emailId, password}  = req.body;

    const updates = {};
    if(name !== undefined) updates.name = name;
    if(userName !== undefined) updates.userName = userName;
    if(emailId !== undefined) updates.emailId = emailId;
    if(password !== undefined) updates.password = await bcrypt.hash(password,10);

    if(Object.keys(updates).length === 0)
        return res.status(400).json({msg:"Atleast one field is compulsory for the update"});


    const updateUser = await Users.findByIdAndUpdate(id, {$set:updates}, {returnDocument:"after", runValidators:true});

    if(!updateUser)
        return res.status(400).json({
        msg:"User not exist"
        })
    
    res.status(404).json({
       msg:"User  data updated",
       updateUser
       })
    
   } 
   catch (error) {
        res.status(500).json({
            msg:error.message
        })    
    }
});


router.delete("/", async(req, res)=>{
    try {
        const {id} = req.params;
        const deletedUser = await Users.findByIdAndDelete(id);
       
        if(!deletedUser)
            return res.status(404).json({msg:"User not exist"});
        
        res.status(200).json({msg:"User deleted successfully"});
    } 
    catch (error) {
    res.status(500).json({msg:error.message});
    }
});


router.delete("/", async(req, res)=>{
   try {
        const clear = await Users.deleteMany({});
        res.status(200).json({
            msg:"All user deleted successfully",
            deletedCount:clear.deletedCount
        });
    } 
   catch (error) {
        res.status(500).json({
            msg:error.message
        })   
   }
});


    module.exports={
    UserRouter:router
   }
        