const mongoose = require("mongoose")

const hotelSchema = new mongoose.Schema({
    name : {
        type : string ,
        required:true,
    },
    rating :{
        type:Number,
        required:true,
        min:0,
        max:5
    }
});