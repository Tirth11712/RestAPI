const express = require('express');
const mongoose = require('mongoose');
const Item = require('./models/item');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

//middleware to parse json data
app.use(express.json());
app.use(express.urlencoded({extended:true}));


//connect to database
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('Error connecting to MongoDB:', err));
    

//crud operations
//1.get  files
app.get('/items',async(req,res)=>{
    const users=await Item.find();
    res.json(users);
});

app.get('/items/:id',async(req,res)=>{
    try{
        const user=await Item.findById(req.params.id);
        if(!user){
            return res.status(404).json({message:"User not found"});
        } 
        res.json(user);
    }catch(err){
        res.status(500).json({message:"Invalid ID format",error:err.message});
    }
});


//2.post or create files 
app.post('/items',async(req,res)=>{
    if(!req.body || Object.keys(req.body).length === 0){
        return res.status(400).json({message:"Request body cannot be empty"});
    }
    const {firstname,lastname,email,phone}=req.body;
    
    if(!firstname || !lastname || !email || !phone){
        return res.status(400).json({message:"All fields (firstname, lastname, email, phone) are required"});
    }

    try{
        const item=await Item.create({firstname,lastname,email,phone});
        res.status(201).json({message:"User created successfully",item});
    }catch(err){
        res.status(500).json({message:"Error creating user",error:err.message});
    }
});


//3.update files or put files
app.put('/items/:id',async(req,res)=>{
    if(!req.body || Object.keys(req.body).length === 0){
        return res.status(400).json({message:"Request body cannot be empty"});
    }
    const {firstname,lastname,email,phone}=req.body;
    
    try{
        const item=await Item.findByIdAndUpdate(req.params.id,{firstname,lastname,email,phone},{new:true});
        if(!item){
            return res.status(404).json({message:"User not found"});
        }   
        res.json({message:"User updated successfully",item});
    }catch(err){
        res.status(500).json({message:"Error updating user",error:err.message});
    }   
});


//4.delete files
app.delete('/items/:id',async(req,res)=>{
    try{
        const item=await Item.findByIdAndDelete(req.params.id);
        if(!item){
            return res.status(404).json({message:"User not found"});
        }
        res.json({message:"User deleted successfully",item});
    }catch(err){
        res.status(500).json({message:"Error deleting user",error:err.message});
    }
}); 


const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>console.log(`Server started on port ${PORT}`));