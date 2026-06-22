const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    name:{
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required : true,
        unique: true
    },
    role:{
    type:String,
    enum:["admin","manager", "member"],
    default:"member"
  },
  status: {
    type: Boolean,
    required: true
  },
  createdAt: {
    type: Date,
    required: true
  },
  updatedAt: {
    type: Date,
    required: true
  }
});


const loginSchema = mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        reqired: true
    }
})

module.exports = mongoose.model("LoginSchema", Login);
module.exports = mongoose.model("UserSchema", User);