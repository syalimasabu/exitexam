const express= require('express')
const cors=require('cors')
const FeedbackModel=require('./models/FeedbackModel')

require('dotenv').config()
const connectDB=require('/db')

 const app=express()
 app.use((cors))
 app.use((express.json))
 app.use('feedback',FeedbackModel)
connectDB();
 