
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

try {
    // Testar a conexão
    await sequelize.authenticate()
    log("Conexão estabeleciada!", "SUCCESS")

    // Criar tabelas
    await sequelize.sync()
    log("Tabelas sincronizadas com sucesso.", "SUCCESS")

    // Criar tarefas
    await Task.create({
        title: "Despesa",
        description: "Despesa caseira para o final do ano"
    })

    // Lstar as tarefas
    const tasks = await Task.findAll()
    console.log(tasks.map(task => task.toJSON()))

} catch (error) {
    log(error, "ERROR")
} finally {
    await sequelize.close()
}