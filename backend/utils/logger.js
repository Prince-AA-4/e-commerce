// utils/logger.js
import winston from "winston";

const { combine, timestamp, colorize, printf, json } = winston.format;

// Custom format for development
const devFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

const logger = winston.createLogger({
  // Only log errors and warnings in production
  level: process.env.NODE_ENV === "production" ? "warn" : "debug",

  transports: [
    // Development — log to console with colors
    new winston.transports.Console({
      format: combine(
        colorize(),
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        devFormat,
      ),
    }),

    // Production — log errors to file
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
      format: combine(timestamp(), json()),
    }),

    // Production — log everything to file
    new winston.transports.File({
      filename: "logs/combined.log",
      format: combine(timestamp(), json()),
    }),
  ],
});

export default logger;
