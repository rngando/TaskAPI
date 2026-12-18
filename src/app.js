
import express from "express"
import routes from "./routes/taskRoutes.js"
import errorMiddleware from "./middlewares/errorMiddleware.js"

const app = express()

// Middlewares
app.use(express.json())

// Rotas
app.use(routes)

// Tratamento de erros
app.use(errorMiddleware)

export default app
