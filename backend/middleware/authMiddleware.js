// const jwt = require('jsonwebtoken');

// // Use in every protected route — works the same regardless of database
// const verifyToken = (req, res, next) => {
//   const token = req.headers['authorization']?.split(' ')[1];
//   if (!token) return res.status(401).json({ success: false, message: 'No token provided' });
//   try {
//     req.user = jwt.verify(token, process.env.JWT_SECRET || 'clinikx_secret_2024');
//     next();
//   } catch {
//     res.status(403).json({ success: false, message: 'Invalid token' });
//   }
// };

// const authorizeRoles = (...roles) => (req, res, next) => {
//   if (!roles.includes(req.user.role))
//     return res.status(403).json({ success: false, message: 'Access denied' });
//   next();
// };

// module.exports = { verifyToken, authorizeRoles };

import jwt from "jsonwebtoken";

export const authmiddleware = (req, res, next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(400).json({Success:false, message:"Not Authorized"});
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.user = decoded;

        next();
        
    } catch (error) {
        res.status(400).json({message:error.message})
        
    }
}