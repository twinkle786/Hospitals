import mongoose from "mongoose";
const paymentSchema = new mongoose.Schema({
    clinic:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"clinic",
        required:true
    },
    subscription:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"subscription",
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    paymentMethod:{
        type:String,
        enum: [
            "UPI",
            "CARD",
            "NET_BANKING"
        ],required:true
    },
    transactionId:{
        type:String,
        required:true,
        unique:true,
    },
    status:{
        type:String,
        enum:[
            "SUCCESS",
            "FAILED"
        ],
        default: "SUCCESS"
    }
},
{
    timestamps:true
}
);

const paymentschema = mongoose.models.payment || mongoose.model("payment" , paymentSchema);
export default paymentschema;