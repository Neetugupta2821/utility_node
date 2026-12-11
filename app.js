
const express = require("express")

const User = require("./Model/UserSchema")
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose');

const bcrypt = require("bcrypt");
require('dotenv').config();
const userRouter =require('./routes/userRoutes')
const cookieParser = require('cookie-parser');
const app = express();

const port = 8080;
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded bodies (form data)
const connectDB = async () => {
    try {
        const conn = await mongoose.connect("mongodb://localhost:27017", {

            dbName: 'MyDatabaseName',
        })
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
    }
}

app.use('/api',userRouter)

connectDB()
    .then(() => {
        app.listen(port, (() => {
            console.log("server start my end")
        }))
    }).catch(() => {
        console.error("Server not started because MongoDB connection failed.");
    })
