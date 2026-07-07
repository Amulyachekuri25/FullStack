const mongoose=require("mongoose");

const productSchema=new mongoose.Schema({
    // Id:{
    //     type:Number,
    //     required:true,
    // },
    name:{
        type:String,
        required: true,
        trim:true, 
    },
    category:{
        type: String,
        required : true, 
        lowercase:true, 
        trim:true, 
    }
    ,
    quantity:{
        type:Number,
    },
},
{
    timestamps: true,
})

// calling every time user not as userschema
module.exports=mongoose.model("product",productSchema);