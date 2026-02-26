const express = require("express");
const app = express();
const connectDb = require('./db/connect');
const tasks = require('./routes/tasks');
require("dotenv").config();

app.use(express.json());

// routes
app.use('/api/v1/tasks',tasks);

const PORT = 3000;

const start = async ()=>{
 try {
    await connectDb(process.env.MONGODB_URI)
    console.log("db connected");
    app.listen(PORT,()=>{
        console.log(`Server is Running on port ${PORT}`);
    })
 } catch (error) {
    console.log(error);
 }
}

start();



