import express from "express";
import { authmiddleware } from "../Middleware/authmiddleware.js";
import {makePayment,getMyPayments} from "../Controllers/paymentController.js";

const paymentRouter = express.Router();

paymentRouter.post("/make" , authmiddleware,makePayment);
paymentRouter.get("/details", authmiddleware, getMyPayments);

export default paymentRouter;