// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');

// const app = express();


// connectDB();

// app.use(cors());
// app.use(express.json());


// app.use('/api/auth',            require('./routes/authRoutes'));
// app.use('/api/clinics',     require('./routes/clinicRoutes'));        


// app.get('/', (req, res) => res.json({ message: 'ClinikX API running' }));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log('Server running on port ' + PORT));

import express from "express";
import 'dotenv/config';
import cors from "cors";
import cookieParser from "cookie-parser";

import ConnectDB from "./Database/db.js";
import  router from "./Routes/UserRoutes.js";
import clinicrouter from "./Routes/clinicRoutes.js";
import subscriptionRouter from "./Routes/subscriptionRoutes.js";
import paymentRouter from "./Routes/paymentRoutes.js";

ConnectDB();

const port = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials:true}))



app.get("/" , (req,res) => res.send("API IS WORKING "));
app.use("/api/users" , router);
app.use("/api/clinics", clinicrouter);
app.use("/api/subscription" , subscriptionRouter);
app.use("/api/payment" , paymentRouter);







app.listen( port , (req , res) => {

    console.log(`the server is running on port ${port}`)

})


