import "reflect-metadata";
import express from "express";
import cors from "cors";
import middleware from "i18next-http-middleware";
import i18next from "./config/i18n";
import { config } from "./config/app";
import { AppDataSource } from "./config/database";
import userRoutes from "./routes/userRoutes";
import { globalErrorHandler } from "./middlewares/error.middleware";

const app = express();

// Middleware Bảo mật & Giao tiếp
app.use(cors({ origin: config.server.corsOrigin }));
app.use(express.json());

// Middleware Đa ngôn ngữ (i18n)
app.use(middleware.handle(i18next));

// Routes chính
app.use('/api/users', userRoutes);

// Global Error Handler (Bắt buộc nằm cuối)
app.use(globalErrorHandler);

// Khởi tạo Database Connection & Khởi động Server
AppDataSource.initialize().then(() => {
    console.log(`✅ Database [${config.database.type}] đã được kết nối thành công!`);
    
    app.listen(config.server.port, () => {
        console.log(`🚀 Server đang chạy tại http://localhost:${config.server.port} (Môi trường: ${config.env})`);
        console.log('Các route API:');
        console.log('- GET  /api/users');
        console.log('- GET  /api/users/:id');
        console.log('- POST /api/users');
        console.log('- PUT  /api/users/:id');
    });
}).catch((err) => {
    console.error("❌ Lỗi khi khởi tạo Database Connection", err);
});
