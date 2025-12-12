const express = require("express");

const app = express();

app.use("/profile",(req,res)=>{
    res.send("hello form the profle!");
});

app.use("/home",(req,res)=>{
    res.send("hello form the home page!");
});

app.listen(3000,()=>{
    console.log("server is successfully listening on port 3000");
});