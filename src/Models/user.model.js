const mongoose = require("mongoose");
const validator = require("validator")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minLength:3,
        maxLength:25,
        require:true,
        trim:true
    },

    userName:{
        type:String,
        unique:true,
        minLength:5,
        maxLength:20,
        require:true,
        trim:true
    },

    emailId:{
        type:String,
        unique:true,
        validate:{
            msg:"{VALUE} is not a valid EmailId",
            validator:(info)=>{
             return validator.isEmail(info);
            }
        }
    },

    password:{
        type:String,
        validate:{
            msg:"{VALUE} is not a strong password",
            validator:(info)=>{
              return validator.isStrongPassword(info);
            }
        }
    }

})



const Users = mongoose.model("User", userSchema);
module.exports={Users};