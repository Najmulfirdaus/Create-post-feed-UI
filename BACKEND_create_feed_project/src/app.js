const express=require('express')
const multer=require('multer')
const postModel=require('./models/post.model')
const uploadFile=require('./services/storage.service')
const cors=require('cors')
const app=express()

const upload=multer({storage:multer.memoryStorage()})

app.use(cors())


app.post('/create-post',upload.single("image"),async(req,res)=>{
    console.log(req.body)
    console.log(req.file)
    const result=await uploadFile(req.file.buffer)
    const post= await postModel.create({
        image:result.url,
        content:req.body.content
    })
    res.status(201).json({
        msg:"crerated",
        post
    })
})

app.get('/post',async(req,res)=>{
    const post=await postModel.find()
    res.status(200).json({
        msg:"fetched "
,
post    })
})

app.delete("/post/:id",async(req,res)=>{
    const id=req.params.id;
    await postModel.findByIdAndDelete(id)
    res.status(200).json({
        msg:"deleted"
    })
})









module.exports=app