import express from "express";
import helmet from "helmet";
import cors from "cors";
import { configDotenv } from "dotenv";
import { userRoutes } from "./routes/userRoutes.js";
import { db } from "./db.js";
import { authRoutes } from "./routes/authRoutes.js";
import { employeeRouter } from "./routes/employeeRoutes.js";

configDotenv();

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors());

// ROUTES
app.use("/api/auth/users", userRoutes);
app.use("/api/auth", authRoutes)
app.use("/api/auth/employees", employeeRouter)

async function connectDb() {
  try {
    const connection = await db.getConnection();
    console.log("MYSQL Connection Successful!");
    connection.release();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

async function startServer() {
  try {
    await connectDb().then(() => {
      app.listen(PORT, () => {
        console.log(`Server is Running at http://localhost:${PORT}`);
      });
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();
