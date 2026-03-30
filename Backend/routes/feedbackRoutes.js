const mongoose=require('mongoose')
const Router=express.Router
const FeedbackModel=re
Router.post('/post',async((req,res)=>{
const data= new Feedback()
await (data.save)
res.json(data)
})),
Router.get('/',async((req,res)=>{
    await (data.Feedback.find)
    res.json(data)
    res
})),
Router.Put('/:id',async((req,res)=>{
    const update=
    await (Feedback.findByIDandUpdate)
    res.json(update)
})),
Router.delete('/:id',async((req,res)=>{
    await (Feedback.findByIDandDelete)
    res({message:"deleted"})
}))
module.export=Router