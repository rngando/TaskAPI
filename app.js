
import express from "express"
import routes from "./src/routes/taskRoutes.js"
import { sequelize } from "./src/models/model.js"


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
    log("\x1b[34m Conexão estabeleciada! \x1b[0m", "SUCCESS")

    // Criar tabelas
    await sequelize.sync()
    log("\x1b[32m Tabelas sincronizadas com sucesso. \x1b[0m", "SUCCESS")

    // Configurar rotas
    app.use(routes)

    // Iniciar o servidor
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        log(`\x1b[32m Servidor rodando na porta ${PORT} \x1b[0m`, "SUCCESS")
    })

} catch (error) {
    log(`\x1b[31m Erro ao iniciar o servidor: ${error} \x1b[0m`, "ERROR")
} finally {
    await sequelize.close()
}