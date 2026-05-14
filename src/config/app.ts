import dotenv from "dotenv";
import path from "path";

// Tải file .env từ thư mục gốc
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// Gom nhóm toàn bộ biến môi trường vào một object duy nhất (Tuân thủ SEC-01)
export const config = {
    env: process.env.NODE_ENV || "development",
    server: {
        port: Number(process.env.PORT) || 3000,
        corsOrigin: process.env.CORS_ORIGIN || "*",
    },
    security: {
        jwtSecret: process.env.JWT_SECRET || "default_secret",
        jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
    database: {
        type: (process.env.DB_TYPE || "mysql") as any,
        host: process.env.DB_HOST || "mysql",
        port: Number(process.env.DB_PORT) || 3306,
        username: process.env.DB_USERNAME || "root",
        password: process.env.DB_PASSWORD || "secret",
        database: process.env.DB_DATABASE || "app_db",
    }
};
