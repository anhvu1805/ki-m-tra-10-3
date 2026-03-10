const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const userRoutes = require("./routes/userRoutes")
const roleRoutes = require("./routes/roleRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/user-role-api")

app.use("/users", userRoutes)
app.use("/roles", roleRoutes)

app.get("/", (req,res)=>{
 res.send("Server running")
})

app.listen(3000, ()=>{
 console.log("Server running on port 3000")
})
