

import Task from "../models/taskModel.js"



export async function createTask(req, res, next) {
    try {
        const { title, description } = req.body
        await Task.create({ title, description })
        return res.status(201).json({
            message: "Task created successfully"
        })
    } catch (error) {
        next(error)
    }
}

export async function getAllTasks(req, res, next) {
    try {
        const where = {}
        if (req.query.completed !== undefined) {
            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({
                    error: "completed must be 'true' or 'false'"
                })
            }
            where.completed = req.query.completed === "true"
        }
        const tasks = await Task.findAll({ where })
        return res.status(200).json({
            message: "Successfully",
            tasks
        })
    } catch (error) {
        next(error)
    }
}

export async function getTaskById(req, res, next) {
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })
        }
        return res.status(200).json({ task })
    } catch (error) {
        next(error)
    }
}

export async function updateTask(req, res, next) {
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })
        }
        const { title, description } = req.body
        await task.update({
            title: title ?? task.title,
            description: description ?? task.description
        })
        return res.status(200).json({
            message: "Task updated successfully",
            task
        })
    } catch (error) {
        next(error)
    }
}

export async function deleteTask(req, res, next) {
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })
        }
        await task.destroy()
        return res.status(200).json({
            message: "Task deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export async function completeTask(req, res, next) {
    try {
        const taskId = req.params.taskId
        const task = await Task.findByPk(taskId)
        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })
        }
        await task.update({
            completed: !task.completed
        })

        return res.status(200).json({
            message: task.completed
                ? "Task marked as completed"
                : "Task marked as not completed",
            task
        })
    } catch (error) {
        next(error)
    }
}

export async function deleteCompletedTasks(req, res, next) {
    try {
        const deletedCount = await Task.destroy({
            where: { completed: true }
        })
        return res.status(200).json({
            message: `${deletedCount} completed tasks deleted successfully`
        })
    } catch (error) {
        next(error)
    }
}
