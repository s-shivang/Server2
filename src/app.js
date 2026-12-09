require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const {UserRouter} = require("./Routes/user.routes")


app.use(express.json());
app.use("/api/v1/users", UserRouter);



mongoose.connect(process.env.DB_url)
.then(()=>{
    console.log("Database Connected Successfully");

    
  app.listen(process.env.PORT, ()=>{
    console.log("Server started");
  })

})
.catch((error)=>{
    console.log(error.message);
})

