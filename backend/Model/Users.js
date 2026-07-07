// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   phone_number: { type: String, required: true, unique: true, maxlength: 10 },
//   role: {
//     type: String,
//     enum: ['super_admin', 'clinic_admin', 'doctor', 'receptionist'],
//     default: 'clinic_admin',
//   },
//   otp: { type: String },
//   otp_expiry: { type: Date },
// }, { timestamps: true });

// module.exports = mongoose.model('User', userSchema);

import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
       type:String,
       required:true,
       unique:true
    },
    phone:{
        type:String,
        required:true,
        unique:true,
        match: [/^[0-9]{10}$/, "Phone number must be 10 Digits"]

    },
    password:{
        type:String,
        required:true,
        
    },
    role:{
        type:String,
        enum:[
            "SUPER_ADMIN",
            "CLINIC_ADMIN",
            "RECEPTIONIST",
            "DOCTOR"
        ],
        required:true,
    },
    otp : {
        type:String,
        default:null,
    },
    otpExpiry:{
        type:Date,
        default:null,

    }

},{
    timestamps: true
}
    
)

const userschema = mongoose.models.users||mongoose.model("user" , UserSchema);

export default userschema