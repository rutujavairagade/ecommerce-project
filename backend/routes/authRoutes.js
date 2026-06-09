const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Register
router.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.status(400).json({
                message:"Email already registered"
            });
        }

        const hashedPassword =
        await bcrypt.hash(password,10);

        const user = new User({
            name,
            email,
            password:hashedPassword
        });

        await user.save();

        res.json({
            message:"User Registered Successfully"
        });

    } catch(error){

        res.status(500).json({
            error:error.message
        });

    }

});

// Login
router.post("/login", async (req,res)=>{

    try{

        const { email,password } = req.body;

        const user =
        await User.findOne({ email });

        if(!user){

            return res.status(400).json({
                message:"User Not Found"
            });

        }

        const match =
        await bcrypt.compare(
            password,
            user.password
        );

        if(!match){

            return res.status(400).json({
                message:"Invalid Password"
            });

        }

        res.json({
            message:"Login Success",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });

    }catch(error){

        res.status(500).json({
            error:error.message
        });

    }

});

module.exports = router;