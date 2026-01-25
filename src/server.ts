/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(envVars.DB_URL);
    console.log("Connected to MongoDB");

    server = app.listen(envVars.PORT, () => {
      console.log(`Server is listening on port ${envVars.PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

startServer();

process.on("unhandledRejection", (reason: Error) => {
  console.error("Unhandled Rejection At", reason.stack || reason);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

// To test unhandled rejection, you can uncomment the following line:
// Promise.reject(new Error("Simulated unhandled rejection"));

process.on("uncaughtException", (reason: Error) => {
  console.error("Uncaught Rejection At", reason.stack || reason);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

// To test uncaught exception, you can uncomment the following line:
// throw new Error("Simulated uncaught exception");

process.on("SIGTERM", () => {
  console.error("SIGTERM signal received");
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});
