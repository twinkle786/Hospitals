import clinicschema from "../Model/Clinic.js";

export const clinicApproved = async (req , res , next) => {
    try {
        const clinic = await clinicschema.findOne({ClinicAdmin:req.user.id});

        if(!clinic){
            return res.status(400).json({Success:false,message:"Clinic Not found"});
        }

        if(clinic.status !== "APPROVED"){
             return res.status(400).json({Success:false,message:"Clinic Not Approved by Super Admin"});
        }

        next();
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}