import { ValidationError } from "sequelize";
import logger from "../utils/logger.js";

export const globalErrorHandler = (err, req, res, next) => {
    
    // Log error for debugging in development only
    if (process.env.NODE_ENV === "development") {
        logger.error(err);
    }

    // Default error values
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Sequelize validation error
    if (err instanceof ValidationError) {
        statusCode = 400;
        message = err.errors.map((e) => e.message);
    }

    // Sequelize unique constraint error
    if (err.name === "SequelizeUniqueConstraintError") {
        statusCode = 409;
        message = err.errors.map((e) => e.message);
    }

    // Sequelize database connection error
    if (err.name === "SequelizeConnectionError") {
        statusCode = 503;
        message = "Database connection error, please try again later";
    }

    // JWT errors
    if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Token has expired, please login again";
    }

    if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token, please login again";
    }

    // Syntax error in request body (malformed JSON)
    if (err instanceof SyntaxError && err.status === 400) {
        statusCode = 400;
        message = "Invalid JSON in request body";
    }

    return res.status(statusCode).json({
        success: false,
        message,
        // Show stack trace in development only
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
};