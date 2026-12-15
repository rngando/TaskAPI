
import express from "express"
import Task from "../models/model.js"


const routes = express.Router()

routes.post("/api/tasks", async (req, res) => {
    const title = req.body.title
    const description = req.body.description

    console.log(`Received task: ${title} - ${description}`)
    try {
        await Task.create({
            title,
            description
        })
        res.status(201).json({ message: "Task created successfully" })
    } catch (error) {
        console.error("Error creating task:", error)
        return res.status(500).json({ error: "Failed to create task" })
    }
})

export default routes