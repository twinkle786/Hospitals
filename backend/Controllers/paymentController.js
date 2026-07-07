import clinicschema from "../Model/Clinic.js";
import subscriptionschema from "../Model/Subscription.js";
import paymentschema from "../Model/Payment.js";

export const makePayment = async (req,res) => {
    try {
        if(req.user.role !== "CLINIC_ADMIN"){
            return res.status(400).json({
                message:"Only clinic Admin Can make Payment "
        });
    }

    const clinic = await clinicschema.findOne({ClinicAdmin:req.user.id});

    if(!clinic){
 return res.status(400).json({Success:false,message:"Clinic Not found"});   
 }

 const subscription = await subscriptionschema.findOne({clinic:clinic._id,
    status:"PENDING_PAYMENT"
 });

 if(!subscription){
    return res.status(400).json({Success:false,message:" Subscription Not found "});
 }

 const {paymentMethod} = req.body;

 const payment = await paymentschema.create({
    clinic: clinic._id,
    subscription: subscription._id,
    amount: subscription.amount,
    paymentMethod,
    transactionId: "TXN" + Date.now(),

    status: "SUCCESS"
 });
 subscription.status = "ACTIVE";

 await subscription.save();

 res.status(200).json({success:true , message:"Payment Successfull", payment});

        
    } catch (error) {
         res.status(400).json({Success:false , message:error.message})
    }
}

export const getMyPayments = async(req,res) => {
    const clinic = await clinicschema.findOne({ClinicAdmin: req.user.id});

     if(!clinic){
        return res.status(400).json({Success:false,message:" Clinic Not Found "});
    }

    const payments = await paymentschema.find({clinic: clinic._id}).populate("subscription");

    if(payments.length === 0){
        return res.status(400).json({Success:false,message:" No Payments Found "});
    }

    res.status(200).json(payments);

}