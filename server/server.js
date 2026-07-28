const express=require("express");
const cors= require('cors');
const mongoose = require('mongoose');
const path=require('path');

// const cookieParser = require('cookie-parser');

//utils
const connectDB = require('./config/db.js');

require('dotenv').config();
const PORT= process.env.PORT || 5000;

connectDB();


const productRoutes = require("./routes/productRoutes");
const postRoutes = require("./routes/postRoutes");
const collectionRoutes = require("./routes/collectionRoutes");

const app =express();



app.use(cors({
  origin:   process.env.FRONTEND_URL||'http://localhost:5173',
  credentials: true
}));
app.use(express.json());



app.use("/api/products", productRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/collections", collectionRoutes);


 app.listen(PORT,()=>{
    console.log(`Server is listening at ${PORT}.`);
 });