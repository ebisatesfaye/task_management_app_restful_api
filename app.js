const express = require("express");
const app = express();
const connectDb = require('./db/connect');
const tasks = require('./routes/task');
const notFound = require("./middlewares/not-found");
require("dotenv").config();

app.use(express.json());
app.use(express.static('./public'));

// routes
app.use('/api/v1/tasks',tasks);

// handle not found page
app.use(notFound);

const PORT = 5000;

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



