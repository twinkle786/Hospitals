import user from '../Model/Users.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

//  export const registerUser = async (req , res) => {
//     try{
//         const {name,phone,password,role} = req.body;

//         if(!name || !phone || !password || !role) {
//             res.status(400).json({success:false,message:"all the fields are mandatory"});
            
//         }
//         if(!/^\d{10}$/.test(phone)){
//             return res.status(400).json({success:false , message:"phone number must be 10 digits"})
//         }
//         const existingUser = await user.findOne({phone});

//         if(existingUser){
//             return res.status(400).json({Success: false ,message:"user already exists"} );
//         }
//         const hashedpassword = await bcrypt.hash(password , 10);
//         const User = await user.create({
//             name,
//             phone,
//             password:hashedpassword,
//             role
//         });

//         const token = jwt.sign({id: User._id,role: User.role}, process.env.JWT_SECRET_KEY,{expiresIn: '7d'});

//         res.cookie("token" , token ,{
//             httpOnly : true,
//             secure: process.env.NODE_ENV === "production",
//             sameSite: process.env.NODE_ENV === "production" ? "none" : "strict" , 
//             maxAge: 7 * 24 * 60 * 60 * 1000

//         })

        

//         res.status(201).json({
//             _id:User._id,
//             name:User.name,
//             phone:User.phone,
//             role:User.role
//         })



//     }
//     catch(error){
//         res.status(400).json({sucess:false,message:error.message});

//     }
    
    

//}
  export const loginUser = async (req , res) => {
    try{
        const {phone , password} = req.body;

        
        

        if(!/^\d{10}$/.test(phone)){
            return res.status(400).json({success:false , message:"phone number must be 10 digits"})
        }

        const User = await user.findOne({phone});

        if(!User){
            return res.status(400).json({Success:false,message:"Invalid Crentials "});
        }

        const isMatch = await bcrypt.compare(password,User.password);

        if(!isMatch){
            return res.status(400).json({Sucess:false,message:"Invalid password"})
        }

         const token = jwt.sign({id: User._id,role:User.role}, process.env.JWT_SECRET_KEY,{expiresIn: '7d'});

        res.cookie("token" , token ,{
            httpOnly : true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict" , 
            maxAge: 7 * 24 * 60 * 60 * 1000

        })

        res.status(200).json({
            token,User:{
                id:User._id,
                name:User.name,
                role:user.role
            }

        });

    }catch(error){
         res.status(400).json({sucess:false,message:error.message});
    }

}

export const logout = async (req,res) => {
    res.clearCookie("token");

    res.status(200).json({
        success:true,message:"Logout Successfully"
    });

}

export const createClinicAdmin = async (req,res) => {

    
    try {
        if(req.user.role !== "SUPER_ADMIN"){
            return res.status(400).json({
                message:"Only Super Admin Can create Clinic Admin"
            });

        }
        const {name,email,phone,password} = req.body;

         if(!name || !phone || !password || !email) {
            res.status(400).json({success:false,message:"all the fields are mandatory"});
            
        }
        if(!/^\d{10}$/.test(phone)){
            return res.status(400).json({success:false , message:"phone number must be 10 digits"})
        }
         const existingUser = await user.findOne({phone});

        if(existingUser){
            return res.status(400).json({Success: false ,message:"user phone already exists"} );
        }
        const existingEmail = await user.findOne({email});
        if(existingEmail){
            return res.status(400).json({Success: false ,message:"user Email already exists"} );
        }
        const hashedpassword = await bcrypt.hash(password , 10);
        const clinicadmincreate = await user.create({
            name,
            email,
            phone,
            password:hashedpassword,
            role:"CLINIC_ADMIN"
        });

        res.status(200).json({Success:true,message:"Clinic Admin Created Successfully",
            clinicadmincreate:{
                name:clinicadmincreate.name,
                role:clinicadmincreate.role
            }
        })

        
    } catch (error) {
         res.status(400).json({sucess:false,message:error.message});
    }

}

export const sendOtp =  async (req,res) => {
    try {
        const {phone} = req.body;

        if(!phone){

            return res.status(400).json({Success:false, message:"Phone number is required"});

        }

        const User = await user.findOne({phone});

        if(!User){
            return res.status(400).json({success:false, message:"Clinic not found"});
        }

        const otp = Math.floor(1000+ Math.random() * 9000).toString();

        User.otp = otp;
        User.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

        await User.save();

        console.log("Otp" , otp);

        return res.status(200).json({success:true,message:"otp sent successfully"});
        
    } catch (error) {
        res.status(400).json({sucess:false,message:error.message});
    }

}

export const VerifyOtp = async (req,res) => {
    try {
        const {phone , otp} = req.body;

        const User = await user.findOne({phone});

        if(!User){
            return res.status(400).json({success:false,message:"user not found"});
        }

        if(!User.otp){
                        return res.status(400).json({success:false,message:"otp not generated"});

        }

        if(User.otp !== otp){
                        return res.status(400).json({success:false,message:"user not found"});

        }
         if(User.otpExpiry < new Date()){
                return res.status(400).json({success:false,message:"otp expired"});

         }

        const token = jwt.sign({id: User._id,role:User.role}, process.env.JWT_SECRET_KEY,{expiresIn: '7d'});

        User.otp = null;
        User.otpExpiry = null;

        await User.save;

        res.cookie("token" , token ,{
            httpOnly : true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict" , 
            maxAge: 7 * 24 * 60 * 60 * 1000

        })

        res.status(200).json({
            token,User:{
                id:User._id,
                name:User.name,
                role:User.role
            }

        });


        
    } catch (error) {
                res.status(400).json({sucess:false,message:error.message});

    }
}
    


