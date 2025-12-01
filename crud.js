const express = require("express")
const app = express()
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
import Task from "../models/Task"
import User from "../models/User"

app.use(express.json())

app.post("/register", async (req, res) => {
        const user = await User.findById(req.params.id)

        if(user) return res.status(400).send("User is already added")
        
        const newUser = await User.create(req.body)

        res.status(200).send(newUser)

        
})

app.post("/login", async (req, res) => {
    const user = await User.findById(req.params.id)
    const {email, password} = req.body
    if(!user) return res.status(400).send("user not found")

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch) return res.status(400).send("Password is incorrect")
    const token = jwt.sign({id: user._id, pass: user.password}, SECRET_KEY, {expiresIn: "1h"})
    res.status(200).send(token)
})

app.post("/createtask", async (req, res) => {
    const task = await Task.create(req.body)

    res.status(200).send(task)
})

app.put("/updateTask", async(req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true})

    if(!task) return res.status(400).send("Task not found")

        res.status(200).send(task)
})

app.delete("/deleteTask", async(req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id)

    if(!task) return res.status(400).json("Task not found")

        res.status(200).json("task deleted ")

})


app.listen(3000, () => {
    console.log("server running on 3000 port")
})
