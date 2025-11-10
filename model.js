const mongoose = require("mongoose")

const Logusers = new mongoose.Schema({
    firstname:{
        type : String,
        required : true 
    },
    lastname:{
        type : String,
        required : true 
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    city :{
        type : String,
        required : true 
    },
    address:{
        type : String,
        required : true 
    },
    phno:{
        type : String,
        required : true,
        // integer : true   
    },
    // time :{
    //     type : String,
    //     required : true,
    // }
})

module.exports = mongoose.model("Logusers",Logusers)