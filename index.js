const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/ex5').then(()=>{ console.log('database connected successfully')}
)
const UserSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String, required:true}
},{timestamps:true})

const User = mongoose.model('User', UserSchema)

app.post('/user', async (req,res) => {
    const{name, email} = req.body
    try {
     const newUser =  await User.create(req.body)
        console.log('user created successfully' )
        res.json({message:'user created successfully', newUser})

        
    } catch (error) {
        console.error(error, 'error creating user')
    }
})

app.get('/user', async(req,res) =>{
    try {
        const getUsers = await User.find()
        res.status(200).json({message:'user', getUsers})
    } catch (error) {
        res.status(401).json({message:'failed fetch data'})
    }
})


app.listen(5000, ()=>{
    console.log('your backend is active')
})