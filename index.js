
import app from "./src/app.js"
import { log } from "./src/utils/logger.js"
import { sequelize } from "./src/config/database.js"


async function startServer() {
    try {
        // Testar conexão
        await sequelize.authenticate()
        log("Conexão estabelecida!", "SUCCESS")

        // Sincronizar tabelas
        await sequelize.sync()
        log("Tabelas sincronizadas com sucesso.", "SUCCESS")

        // Iniciar servidor
        const PORT = process.env.PORT || 3000

        app.listen(PORT, () => {
            log(`Servidor rodando na porta ${PORT}`, "SUCCESS")
        })

    } catch (error) {
        log(`Erro ao iniciar o servidor: ${error}`, "ERROR")
        process.exit(1)
    }
}

await startServer()
