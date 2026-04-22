// const express = require('express');
// const db = require('./config/db');
// const cors = require('cors');

import express from "express";
const app = express();
import db from "./config/db.js";
import cors from "cors";
import route from "./routes/productroute.js"
import routes from "./routes/userroutes.js"
import 'dotenv/config'


app.use(cors());
app.use('/uploads', express.static('uploads'))
app.use(express.json())

app.use('/api/products',route);

app.use('/api/user',routes)


const PORT = process.env.PORT;
app.listen(PORT,()=>{
    console.log(`Port is listening on ${PORT}`);
});





// "firstName":"abbas",
//     "lastName":"bukhari",
//    " username":"abbas1472",
//     "email":"abbas123@gmail.com",
//     "password":"wer321",
//     "address":"lahore",
//     "phonenumber":123,
//     "postalCode":234