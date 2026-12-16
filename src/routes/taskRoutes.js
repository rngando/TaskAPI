
import express from "express"
import Task from "../models/model.js"
import { log } from "../utils/logger.js"


const routes = express.Router()

routes.post("/api/tasks", async (req, res) => { // Criar tarefa
    try {
        const title = req.body.title
        const description = req.body.description
        await Task.create({ title, description })
        log(`\x1b[32m Task created successfully \x1b[0m`, "SUCCESS")
        res.status(201).json({ message: "Task created successfully" })
    } catch (error) {
        log(`\x1b[31m Error creating task: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ error: "Failed to create task" })
    }
})

routes.get("/api/tasks", async (req, res) => { // Listar todas as tarefas
    try {
        const where = {}
        if (req.query.completed !== undefined) {
            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({ error: "completed must be 'true' or 'false'" })
            }
            where.completed = req.query.completed === "true"
        }
        const tasks = await Task.findAll({ where })
        return res.status(200).json({ message: "successfully", tasks })
    } catch (error) {
        log(`\x1b[31m Error fetching tasks: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ error: "Failed to fetch tasks" })
    }
})

routes.get("/api/tasks/:taskId", async (req, res) => { // Consultar uma tarefa
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (task) {
            return res.status(404).json({ message: "Task not found" })
        } return res.status(200).json({ task: task })
    } catch (error) {
        log(`\x1b[31m Error fetching task: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ error: "Failed to fetch task" })
    }
})

routes.put("/api/tasks/:taskId", async (req, res) => { // Atualizar uma tarefa
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        }
        const { title, description } = req.body
        if (!title) title = task.title
        if (!description) description = task.description
        
        await task.update({ title, description })
        log(`\x1b[32m Task updated successfully \x1b[0m`, "SUCCESS")
        return res.status(200).json({ message: "Task updated successfully", task: task })
    } catch (error) {
        log(`\x1b[31m Error updating task: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ error: "Failed to update task" })
    }
})

routes.delete("/api/tasks/:taskId", async (req, res) => { // Deletar uma tarefa
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        } 
        await task.destroy()
        return res.status(200).json({ message: "Task deleted successfully" })
    } catch (error) {
        log(`\x1b[31m Error deleting task: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ error: "Failed to delete task" })
    }
})

routes.patch("/api/tasks/:taskId/complete", async (req, res) => { // Marcar tarefa como concluída
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) { return res.status(404).json({ message: "Task not found" }) }
        if ( task.completed ) {
            await task.update({ completed: false })
            return res.status(200).json({ message: "task not completed", task })
        } 
        await task.update({ completed: true })
        return res.status(200).json({ message: "task completed", task })
    } catch (error) {
        log(`\x1b[31m Error completing task: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ message: "Failed to complete task" })
    }
})

routes.delete("/api/tasks/completed", async (req, res) => { // Eliminar todas as tarefas concluídas
    try {
        const deletedCount = await Task.destroy({ where: { completed: true } })
        return res.status(200).json({ message: `${deletedCount} completed tasks deleted successfully` })
    } catch (error) {
        log(`\x1b[31m Error deleting completed tasks: ${error} \x1b[0m`, "ERROR")
        return res.status(500).json({ error: "Failed to delete completed tasks" })
    }
})

export default routes