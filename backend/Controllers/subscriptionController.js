import clinicschema from "../Model/Clinic.js";
import subscriptionschema from "../Model/Subscription.js";

export const CreateSubscription = async (req, res) => {

    try {
        if(req.user.role !== "CLINIC_ADMIN"){
             return res.status(400).json({
                message:"Only clinic Admin Can create Subscription "
        });
    }

    const clinic = await clinicschema.findOne({ClinicAdmin: req.user.id});

    if(!clinic){
        return res.status(400).json({Success:false,message:"Clinic Not found"});
    }

    const existingSubscription = await subscriptionschema.findOne({clinic: clinic._id,
        status:{
            $in:["PENDING_PAYMENT","ACTIVE"]
        }
    });

    if(existingSubscription){
         return res.status(400).json({Success:false,message:" Subscription already exists "});
    }

    const {duration , extraDoctors = 0} = req.body;

    let amount = 0;
    let allowedDoctors = 0;

    const endDate = new Date();

    if(duration === "6_MONTHS"){
        amount = 5000;
        allowedDoctors = 2;

        endDate.setMonth(endDate.getMonth() + 6);
    }
    else if (duration === "1_YEAR"){
        amount=10000;
        allowedDoctors=4;
        endDate.setFullYear(endDate.getFullYear() + 1);
    }
    else{
         return res.status(400).json({Success:false,message:" Invalid Duration "});

    }

    amount+= extraDoctors * 500;

    const subscription = await subscriptionschema.create({
        clinic: clinic._id,
        duration,
        allowedDoctors,
        extraDoctors,
        amount,
        endDate
    });

    res.status(200).json({success:true , message:"Subscription created Successfully", subscription});
        
    } catch (error) {
         res.status(400).json({sucess:false,message:error.message});
        
    }
}

export const updatedExtraDoctors = async (req,res) => {
    try {
       const clinic = await clinicschema.findOne({ClinicAdmin : req.user.id})
   

    if(!clinic){
        return res.status(400).json({Success:false,message:" Clinic Not Found "});
    }
     const subscription = await subscriptionschema.findOne({clinic:clinic._id})
    if(!subscription){
        return res.status(400).json({Success:false,message:" Subscription Not Found "});
    }

    const {extraDoctors} = req.body;

    subscription.extraDoctors = extraDoctors;

    const baseAmount = subscription.duration === "1_YEAR" ? 10000:5000;

    subscription.amount = baseAmount+(extraDoctors * 500);

    await subscription.save();

    res.status(200).json({message:"Extra Doctors updated successfully",subscription});
        
    } catch (error) {
        res.status(400).json({sucess:false,message:error.message});
    }
}

export const getMySubscription = async (req,res) => {

    const clinic = await clinicschema.findOne({ClinicAdmin : req.user.id})
   

    if(!clinic){
        return res.status(400).json({Success:false,message:" Clinic Not Found "});
    }

    const subscription = await subscriptionschema.findOne({clinic:clinic._id}).populate("clinic");
    if(!subscription){
        return res.status(400).json({Success:false,message:" Subscription Not Found "});
    }

    res.status(200).json({success:true,message:"last",subscription});

}