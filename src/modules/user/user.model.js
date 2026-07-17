import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    fname : {
        type : String,
        required : true,
        minlength : 2,
        maxlength : 50,
        trim : true
    },
    lname : {
        type : String,
        required : true,
        minlength : 2,
        maxlength : 50,
        trim : true
    },
    email : {
        type : String,
        trim : true,
        required : true,
        unique : true,
        minlength : 5,
        maxlength : 200,
        lowercase : true,
        // match : ["/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/" , "Give a proper email, ....db error"]
    },
    password : {
        type : String,
        required : true,
        minlength : 8,
        maxlength : 200,
        trim : true,
        select : false
    },
    phone : 
    {
        type : String,
        minlength : 10,
        maxlength : 10,
        required : true,
        trim : true,
        unique : true,
    },
    role : {
        type : String,
        required : true,
        default : "user",
    },


    resetPasswardToken : {
        type: String,
        trim : true,
        select : false
    },
    refreshToken : {
        type: String,
        trim : true,
        select : false
    },
    verificationToken : {
        type: String,
        trim : true,
        select : false
    }, 


    isDeleted : {
        type : Boolean,
        default : false
    },
    isVerified : {
        type : Boolean,
        default : false
    }
}, 
{
    timestamps : true
})

const User = mongoose.model("user", userSchema);

export default User;