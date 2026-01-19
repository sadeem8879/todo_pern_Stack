import express from "express"
import cors from "cors"
import prisma from "./db/index.js"
import dotenv from "dotenv";
import bcrypt from "bcrypt" 
dotenv.config();
const app = express()

const PORT = 8080
app.use(express.json())
app.use(cors())
console.log("Database URL:", process.env.DATABASE_URL);  // Debugging line to ensure DATABASE_URL is loaded correctly


app.post('/tudo', async (req, res) => {

    try {
        const { description } = req.body
    
        const newTodo =await prisma.tudo.create(
            {
    
                data: {
                    description,
                }
            })
        
        return res.status(201).json({msg:"Added successfully",newTodo})
    } catch (error) {
        return res.status(500).json({msg:error.message})
    }
})


app.get('/tudo',async (req,res)=>{
    try {

        const allUser = await prisma.tudo.findMany({
            include:{
                // description,
            }
        })
        return res.status(200).json({msg:"fetched successfully",data:allUser})

        
    } catch (error) {
        return res.status(500).json({msg:error.message})
    }
})

app.get('/tudo/:id',async (req,res)=>{

    try {
        let {id}=req.params

        id=parseInt(id)
    
        const user=await prisma.tudo.findUnique({
            where:{
                id,
            }
        })
        return res.status(200).json({msg:"fetched successfully",data:user})

    } catch (error) {
        return res.status(500).json({msg:error.message})
        
    }
})

app.put('/tudo/:id',async (req,res)=>{
    try {
        const {description}=req.body
        let {id}=req.params
        id=parseInt(id)
        const updateUser=await prisma.tudo.update({
            where:{
                id,
                // description
            }
            ,
            data:{
                description,
            }

        })
        return res.status(200).json({msg:"updated successfully",data:updateUser})

    } catch (error) {
        return res.status(500).json({msg:error.message})
        
    }
})


app.delete('/tudo/:id',async (req,res)=>{
    try {
        let {id}=req.params
        id=parseInt(id)
        const deleteUser=await prisma.tudo.delete({
            where:{
                id,
                // description
            }
            // ,
            // data:{
            //     ,
            // }

        })
        return res.status(200).json({msg:"deleted successfully",data:deleteUser})

    } catch (error) {
        return res.status(500).json({msg:error.message})
        
    }
})

app.post('/sign-up',async (req,res)=>{
    
    try {
        const {Username,email,password}=req.body
        
        const hashpass=bcrypt.hashSync(password,10)
        const Register=await prisma.user.create({
            data:{
                Username,
                email,
                password:hashpass
            }
        })

        return res.status(201).json({msg:"Login successfully",data:Register})
    
    } catch (error) {
        return res.status(500).json({msg:error.message})
        
    }
    
})
app.listen(PORT, () => {
    console.log(`server running on ${PORT}`)
})