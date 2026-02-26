const mongoose = require("mongoose");
// const connectionString = "mongodb+srv://ebisa:ebisa@cluster0.oj23ikg.mongodb.net/?appName=Cluster0";

const connectDb = (url) => {
   return mongoose.connect(url);
}

module.exports = connectDb