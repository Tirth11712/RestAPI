const mongoose = require('mongoose');

const itemschema=new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    phone:{
        type: Number,
        required: true,
        unique: true
    }
});
module.exports=mongoose.model("item",itemschema);
