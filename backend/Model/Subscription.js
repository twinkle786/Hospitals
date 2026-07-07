import mongoose from "mongoose";

const SubscriptionSchema = new mongoose.Schema({

    clinic:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"clinic",
        required: true

    },

    duration:{
        type:String,
        enum:["6_MONTHS","1_YEAR"],
        required:true
    },
    allowedDoctors:{
        type:Number,
        required:true
        
    },
    extraDoctors:{
        type:Number,
        default:0

    },
    amount:{
        type:Number,
        required:true
    },
    startDate:{
        type:Date,
        default: Date.now
    },
    endDate:{
        type:Date,
        required:true
    },
    status:{
        type:String,
        enum:["PENDING_PAYMENT","ACTIVE","EXPIRED"],
        default:"PENDING_PAYMENT"
    }
},{
    timestamps:true
})

const subscriptionschema = mongoose.models.subscription  || mongoose.model("subscription" , SubscriptionSchema);
export default subscriptionschema