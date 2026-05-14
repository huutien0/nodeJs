import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { config } from "./app";

export const AppDataSource = new DataSource({
    // Sử dụng cấu hình từ file trung tâm thay vì hardcode
    type: config.database.type,
    database: config.database.database,
    synchronize: config.env === "development", // Chỉ bật tự động đồng bộ khi ở môi trường dev
    logging: false,
    entities: [User],
    subscribers: [],
    migrations: [],
});
