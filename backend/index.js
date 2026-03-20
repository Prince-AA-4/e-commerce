import express from "express";
import dotenv from "dotenv";
import { sequelize } from "./config/dbConfig.js";
import "./database/models/index.model.js";
dotenv.config();
import { globalErrorHandler } from "./middlewares/generalErrorHandler.js";

const app = express();
const port = process.env.PORT || 5600;

app.use(express.json());
app.use(express.urlencoded());

app.use(globalErrorHandler);
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database conected succesfully.");
    console.log("Tables synced successfully.");
    app.listen(port, () => {
      console.log(`Server is runnung on port http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start Server:", error);
  }
};

startServer();
