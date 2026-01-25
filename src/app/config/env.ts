import dotenv from "dotenv";

dotenv.config();

interface EnvConfig {
  PORT: string | number;
  DB_URL: string;
  NODE_ENV: "development" | "production";
}

const loadedEnvVariables = () => {
  const requiredEnvVariables: string[] = ["PORT", "DB_URL", "NODE_ENV"];
  requiredEnvVariables.forEach((varName) => {
    if (!process.env[varName]) {
      throw new Error(`Environment variable ${varName} is not defined`);
    }
  });

  return {
    PORT: process.env.PORT as string,
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    DB_URL: process.env.DB_URL!,
    NODE_ENV: process.env.NODE_ENV as "development" | "production",
  };
};

export const envVars = loadedEnvVariables() as EnvConfig;
