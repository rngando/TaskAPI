
export function log(message, level = "INFO") {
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
