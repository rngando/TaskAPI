
import express from "express"

import {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    completeTask,
    deleteCompletedTasks
} from "../controllers/taskController.js"

const routes = express.Router()

// Criar tarefa
routes.post("/api/tasks", createTask)

// Listar tarefas
routes.get("/api/tasks", getAllTasks)

// Consultar uma tarefa
routes.get("/api/tasks/:taskId", getTaskById)

// Eliminar todas as tarefas concluídas
routes.delete("/api/tasks/completed", deleteCompletedTasks)

// Atualizar uma tarefa
routes.put("/api/tasks/:taskId", updateTask)

// Eliminar uma tarefa
routes.delete("/api/tasks/:taskId", deleteTask)

// Marcar/desmarcar tarefa como concluída
routes.patch("/api/tasks/:taskId/complete", completeTask)

export default routes
