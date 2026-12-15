
import express from "express"
import router from "./src/routes/routes.js"
import Task, { sequelize } from "./src/models/model.js"


function log(message, level = "INFO") {
    const icons = {
        "INFO": "🔵",
        "SUCCESS": "🟢",
        "WARNING": "🟡",
        "ERROR": "🔴",
        "PROCESS": "⚙️"
    }
    const icon = icons[level] || "ℹ️"
    console.log(`${icon} [${level}] ${message}`)
}

const app = express()
app.use(express.json())

try {
    // Testar a conexão
    await sequelize.authenticate()
    log("Conexão estabeleciada!", "SUCCESS")

    // Criar tabelas
    await sequelize.sync()
    log("Tabelas sincronizadas com sucesso.", "SUCCESS")

    // Configurar rotas
    app.use(router)

    // Iniciar o servidor
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        log(`Servidor rodando na porta ${PORT}`, "SUCCESS")
    })

} catch (error) {
    log(error, "ERROR")
} finally {
    await sequelize.close()
}