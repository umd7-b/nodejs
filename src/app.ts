// const express = require("express");
import express from 'express';
import 'dotenv/config' ;
import webRouts from './routes/web';
import getConnection from './config/database';
const app = express();
const PORT = 8080;

// config vew engine
app.set('view engine','ejs');
app.set('views',__dirname+'/views');

//config req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// config static files: images/css/js
app.use(express.static('public'));

// config routes
webRouts(app);



app.listen(PORT,()=>{
    console.log(`My app is running on port: ${PORT}`);
    console.log("env port ",process.env.PORT)
    console.log(__dirname + '/views')
});
