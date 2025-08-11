const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const UserModel = require('./model/User')

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/LoginForm')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB', err);
  });

app.post('/register',(req,res)=>{
  UserModel.create(req.body)
  .then(employees=>res.json(employees))
  .catch(err=>res.json(err))
})  
app.post('/login',(req,res)=>{
    const {email, password} = req.body;
    UserModel.findOne({email:email})
    .then(user=>{
        if(user){
            if(user.password === password){
                res.json("Success")
            }else{
                res.json("the password is incorrect")
            }
        }
    })
})
app.listen(3000,()=>{
    console.log('server is running');
})
