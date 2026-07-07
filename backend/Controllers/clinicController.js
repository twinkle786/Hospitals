import clinicschema from "../Model/Clinic.js";
import paymentschema from "../Model/Payment.js";
import subscriptionschema from "../Model/Subscription.js";

  export const createClinic = async (req,res) => {
    try {
        if(req.user.role !== "CLINIC_ADMIN"){
            return res.status(400).json({
                message:"Only clinic Admin Can create Clinic "
            
        })};

        const {clinicName,ownerName,phone,email,city,address} = req.body
        if(!clinicName || !ownerName || !phone || !email || !city || !address){
            res.status.json({Sucess:false,message:"all fields are mandatory"})
        }
        if(!/^\d{10}$/.test(phone)){
            return res.status(400).json({success:false , message:"phone number must be 10 digits"})
        }
         const existingClinic = await clinicschema.findOne({phone});

        if(existingClinic){
            return res.status(400).json({Success: false ,message:"user Phone  already exists"} );
        }
        const existingEmail = await clinicschema.findOne({email});
        if(existingEmail){
            return res.status(400).json({Success: false ,message:"user Email already exists"} );
        }

        const clinic = await clinicschema.create({
            clinicName,ownerName,phone,email,city,address,
            ClinicAdmin:
            req.user.id
        });

        res.status(201).json(clinic);
        
    } catch (error) {
        res.status(400).json({Success:false , message:error.message , initial:"starting"})
        
    }
  }

  export const getClinics = async (req,res) => {
    try {
        const clinics = await clinicschema.find().populate(
            "ClinicAdmin",
            "name phone role"
        );

        res.json(clinics);
    } catch (error) {
        res.status(400).json({Success:false , message:error.message})
        
    }
  }

  export const  getClinicById = async (req,res) => {
    try {
        const clinic = await clinicschema.findById(req.params.id);

        if(!clinic){
            return res.status(400).json({Success:false,message:"Clinic Not found"});
        }

        res.json(clinic);
        
    } catch (error) {
        res.status(400).json({Success:false,message:error.message})
        
    }

  }

  export const updateClinic = async (req,res) => {
    try {
        const clinic = await clinicschema.findByIdAndUpdate(req.params.id,req.body,
            {
                new:true
            }
        );

        if(!clinic){
             return res.status(400).json({Success:false,message:"Clinic Not found"});
        }
        res.json(clinic);
        
    } catch (error) {
         res.status(400).json({Success:false,message:error.message})
        
    }
  }

  export const deleteClinic = async (req,res) => {
    try {
        const clinic = await clinicschema.findByIdAndDelete(
            req.params.id
        );

        if(!clinic){
             return res.status(400).json({Success:false,message:"Clinic Not found"});
        }

        res.json({message:"clinic Deleted"})

        
        
    } catch (error) {
        res.status(400).json({Success:false,message:error.message})
    }
  }

  export const approveClinic = async (req,res) => {


    try {

        if(req.user.role !== "SUPER_ADMIN"){
            return res.status(400).json({
                message:"Only Super Admin Can Approve Clinic "
            
        })};

         const clinic = await clinicschema.findById(req.params.id);
          if(!clinic){
             return res.status(400).json({Success:false,message:"Clinic Not found"});
        }

        const subscription = await subscriptionschema.findOne({clinic:clinic._id,
            status:"ACTIVE"
        });

        if(!subscription){
        return res.status(400).json({Success:false,message:"Active Subscription Not Found "});
    }

    const payment = await paymentschema.findOne({clinic:clinic._id,status:"SUCCESS"});

    if(payment){
        return res.status(400).json({Success:false,message:"  Payment Not  Found "});
    }

        clinic.status = "APPROVED";
        await clinic.save();

        res.status(200).json({message:"Clinic Approved Successfully"},clinic);

        
    } catch (error) {
         res.status(400).json({Success:false,message:error.message})
    }

  }

  export const rejectClinic = async (req,res) => {


    try {

        if(req.user.role !== "SUPER_ADMIN"){
            return res.status(400).json({
                message:"Only Super Admin Can reject Clinic "
            
        })};

         const clinic = await clinicschema.findById(req.params.id);
          if(!clinic){
             return res.status(400).json({Success:false,message:"Clinic Not found"});
        }

       
        clinic.status = "REJECTED";
        await clinic.save();

        res.status(200).json({message:"Clinic rejected"},clinic);

        
    } catch (error) {
         res.status(400).json({Success:false,message:error.message})
    }

  }

  export const getPendingClinics = async (req,res) => {
    if(req.user.role !== "SUPER_ADMIN"){
        return res.status(400).json({
                message:"Only Super Admin Can see the pending Clinic "});

    }
    const clinics = await clinicschema.find({
        status:"PENDING"
    }).populate("ClinicAdmin");

    res.status(200).json(clinics);
  }






