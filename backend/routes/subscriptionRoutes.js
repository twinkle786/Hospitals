import express from "express";
import { authmiddleware } from "../Middleware/authmiddleware.js";
import {CreateSubscription,getMySubscription, updatedExtraDoctors} from "../Controllers/subscriptionController.js"


const subscriptionRouter = express.Router();

subscriptionRouter.post("/create" ,authmiddleware, CreateSubscription);
subscriptionRouter.get("/details" , authmiddleware, getMySubscription);
subscriptionRouter.put("/extradoctor",authmiddleware,updatedExtraDoctors);

export default subscriptionRouter;