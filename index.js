const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const userModel = require('./model/user_model');
const app=express();

connectDB()

app.get('/',(req,res)=>{
    res.send('Hello World');
})
const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log('server is running on port 3000');
})