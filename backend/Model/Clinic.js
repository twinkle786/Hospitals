// const mongoose = require('mongoose');

// const clinicSchema = new mongoose.Schema({
//   user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   contact_name: { type: String, required: true },
//   clinic_name: { type: String, required: true },
//   city: { type: String, required: true },
//   area: { type: String, required: true },
//   status: {
//     type: String,
//     enum: ['pending', 'hold', 'approved', 'declined'],
//     default: 'pending',
//   },
// }, { timestamps: true });

// module.exports = mongoose.model('Clinic', clinicSchema);

import mongoose from "mongoose";

const ClinicSchema = new mongoose.Schema({
    clinicName :{
        type:String,
        required:true,
    },
   ownerName :{
        type:String,
        requird:true,
    },
   phone :{
        type:String,
        required:true,
        unique:true,
        match:[/^[0-9]{10}$/ , "phone number must be 10 digits"]
    },
    email:{
        type:String,
        required:true,
        unique:true

    },
   city :{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
        
    },
    status:{
        type:String,
        enum : [
            "PENDING",
            "APPROVED",
            "DECLINED",
            "HOLD"
        ],
        default: "PENDING"
    },
    otp:{
        type:String,
        default:null,
    },
    otpExpiry:{
        type:Date,
        default:null

    },
    ClinicAdmin:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
},
{
    timestamps: true

})

const clinicschema = mongoose.models.clinic || mongoose.model("clinic", ClinicSchema)
export default clinicschema