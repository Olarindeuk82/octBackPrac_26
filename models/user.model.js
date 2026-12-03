const mongoose = require("mongoose");
const UserSchema=new mongoose.Schema({
    firstname:{type:String, required:true, trim:true},
    lastname:{type:String, required:true, trim:true},
    email:{type:String, required:true, trim:true, unique:true},
    password:{type:String, required:true, trim:true, select:false},
    photo:{
        public_id:{type:String},
        secure_url:{type:String}
    }
},{timestamps:true, strict:"throw"})
const UserModel = mongoose.model("user", UserSchema);

module.exports = UserModel;