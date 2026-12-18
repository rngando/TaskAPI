
import { log } from "../utils/logger.js"


function errorMiddleware(err, req, res, next) {
    log(`\x1b[31m Error: ${err.message} \x1b[0m`, "ERROR")

    const statusCode = err.statusCode || 500
    return res.status(statusCode).json({
        error: err.message || "Internal Server Error"
    })
}

export default errorMiddleware