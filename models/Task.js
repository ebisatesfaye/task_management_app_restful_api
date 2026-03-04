const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:[true,"you should provide the name value"],
        maxlength:[20,"name char should be up to 20 chars"],

    },
    completed:{
        type:Boolean,
        default:false
    },
})

module.exports = mongoose.model('Task',TaskSchema);