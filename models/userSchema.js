const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name:
    {
        type: String,
        required: true,
        trim: whiteSpace
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowerCase: true
    },
    password:{
        type: String,
        required: true,
        minLength: 8 //min 8 characters
    },
    avatar:{
        ima
    }
});

