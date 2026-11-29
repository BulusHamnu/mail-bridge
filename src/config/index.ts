import dotenv from "dotenv";
dotenv.config();

/* Environment variables */
interface env {
  PORT: number;
  RESEND_API_KEY: string;
  ADMIN_EMAIL: string;
  RESEND_WEBHOOK_SECRET: string;
  MONGODB_URI: string;
  REDIS_CONNECTION: { url: string } | { host: string; port: number };
}

const env: env = {
  PORT: process.env.PORT ? parseInt(process.env.PORT) : 3000,
  RESEND_API_KEY: process.env.RESEND_API_KEY || "",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || "",
  RESEND_WEBHOOK_SECRET: process.env.RESEND_WEBHOOK_SECRET || "",
  MONGODB_URI: process.env.MONGODB_URI || "",
  REDIS_CONNECTION: process.env.REDIS_URL
    ? { url: process.env.REDIS_URL || "" }
    : {
        host: process.env.REDIS_HOST || "127.0.0.1",
        port: Number(process.env.REDIS_PORT) || 6379,
      },
};

export default env;
