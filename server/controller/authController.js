
const bcrypt=require("bcryptjs");
const jwt =require ("jsonwebtoken");
const userModel=require("../models/usermodel");

const register=async(req, res)=>{
    const {name,password}=req.body;

    if(!name || !password){
       return res.json({success:false, message:"name and password is required"})
    }
    
    try{

   
        const isuserexist=await userModel.findOne({name});

        if(isuserexist){
            return res.json({success:false, message:"user is already exists"})
        }


        const hashedpassword= await bcrypt.hash(password,10);

        const newuser=new userModel({
            name, password:hashedpassword
        });

        await newuser.save();
        console.log("new user saved ");

        const token= jwt.sign({id:newuser._id},process.env.JWT_SECRET,{expiresIn:"1m"});
       res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV==="production",
        maxAge:7*24*60*60*1000
       });

       return res.json({success:true,message:"user registration successfully"});

    }catch(err){
            console.log(err)
    }

};





const login=async(req,res)=>{
    const {name,password}=req.body;

    if(!name || !password){
        return res.json({
            success:false,
            message:"name and password is needded"
        });
    }

    try{

        const isuserexist=await userModel.findOne({name});

        if(!isuserexist){
            return res.json({
                success:false,
                message:"user not found"
            });
        }

        const ismatch=await bcrypt.compare(
            password,
            isuserexist.password
        );

        if(!ismatch){
            return res.json({
                success:false,
                message:"invalid password"
            });
        }







        // const refreshToken=jwt.sign(
        //     {id:isuserexist._id},
        //     process.env.REFRESH_SECRET,
        //     {expiresIn:"7d"}
        // );

        // isuserexist.refreshToken=refreshToken;
        // await user.save();

        // res.cookie("accessToken",accessToken,{
        //     httpOnly:true
        // });

        // res.cookie("refreshToken",refreshToken,{
        //     httpOnly:true
        // });

        // return res.json({
        //     success:true,
        //     message:"login successful"
        // });





        const token=jwt.sign(
            {id:isuserexist._id},
            process.env.JWT_SECRET,
            {expiresIn:"1m"}
        );



        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            maxAge:7*24*60*60*1000
        });

        return res.json({
            success:true,
            message:"login successfully"
        });

    }catch(err){
        console.log(err);

        return res.json({
            success:false,
            message:"server error"
        });
    }
};




const refreshToken=async(req,res)=>{

    const token=req.cookies.refreshToken;

    if(!token){
        return res.json({
            success:false,
            message:"refresh token not availabl"
        });
    }

    try{

        const decoded=jwt.verify(
            token,
            process.env.REFRESH_SECRET
        );

        const isuserexistuser=await userModel.findById(decoded.id);

        if(!user){
            return res.json({success:false,message:"user invalid"
            });
        }

  if(user.refreshToken!==token){
            return res.json({success:false,message:"wrong tokken"
            });
        }

        const newAccessToken=jwt.sign(
            {id:isuserexist._id},
            process.env.JWT_SECRET,
            {expiresIn:"1m"}
        );

        res.cookie("accessToken",newAccessToken,{
            httpOnly:true
        });

        return res.json({
            success:true,
            message:"new access token generated"
        });

    }catch(err){
        return res.json({
            success:false,
            message:"refresh tokken expir"
        });
    }
};


module.exports={register,login,refreshToken};