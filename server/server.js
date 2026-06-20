
require("./config/mongodb");
const express=require("express");
const app=express();
require ("dotenv").config()
const router=require("./routes/authrouter.js")


const cookieParser = require("cookie-parser");



app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use("/api",router)




app.get("/",(req, res)=>{
    res.send("server running")
});

app.listen(5000,()=>{
    console.log("app is listening on your port ");
});