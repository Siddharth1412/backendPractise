const express= require("express")
const app = express()

app.get("/",(req,response)=>{
    response.json("Server is running on welcome page")
})

app.get("/welcome",(req,response)=>{
    response.json("Server is running on welcome page")
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})