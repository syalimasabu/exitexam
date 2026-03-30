const mongoose=require('mongoose')
const feedbackSchema=new mongoose.Schema({
    coursename:{
        type:String,
        required:true
    },
    courseduration:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        required:true

    }
})
   module.export=model.Schema('feedback',feedbackSchema)