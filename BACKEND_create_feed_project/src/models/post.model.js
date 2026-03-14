const mongoose=require('mongoose');

const postSchema=new mongoose.Schema({
    image:String,// url is string
    content:String
})

const postmodel=mongoose.model("post",postSchema)

module.exports=postmodel