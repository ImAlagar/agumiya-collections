import express from "express";

import dotenv from "dotenv";


dotenv.config();

const app = express();




app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Health check endpoint
app.get("/test", (req, res) => {
    res.json({ 
        success: true,
        message: "Service is healthy"
    });
});





export default app;