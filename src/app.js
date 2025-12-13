const express = require("express");

const app = express();

const { AdminAuth ,UserAuth}=require("./middlewares/auth.js");


app.use("/admin",AdminAuth);
app.use("/users",UserAuth);

app.get("/admin",(req,res)=>{
    res.send("hello from admin");

});

app.get("/admin/getalldata",(req,res)=>{
    console.log("admin data fetched successfully");
    res.send("hello from admin get all data");
    res.send({firstName:"Akashay",lastName:"Saini"});
});

app.get("/users",(req,res)=>{
    res.send({firstname:"Saurabh",lastname:"Raj"});
});

app.post("/users",(req,res)=>{
    res.send("data saved in the database successfully");
});
app.put("/users",(req,res)=>{
    res.send("whole data updated successfully");
});
app.patch("/users",(req,res)=>{
    res.send("that particular data updated successfully");
});
app.delete("/users",(req,res)=>{
    res.send("data deleted successfully");
});
app.use("/profile",(req,res)=>{
    res.send("hello form the profle!");
});

app.use("/home",(req,res)=>{
    res.send("hello form the home page!");
});

app.listen(3000,()=>{
    console.log("server is successfully listening on port 3000");
});