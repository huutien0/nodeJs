import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { config } from "./app";

const baseOptions = {
    synchronize: config.env === "development", // Chỉ bật tự động đồng bộ khi ở môi trường dev
    logging: false,
    entities: [User],
    subscribers: [],
    migrations: [],
};

export const AppDataSource = new DataSource(
    config.database.type === "mysql"
        ? {
              ...baseOptions,
              type: "mysql",
              host: config.database.host,
              port: config.database.port,
              username: config.database.username,
              password: config.database.password,
              database: config.database.database,
          }
        : {
              ...baseOptions,
              type: "sqlite",
              database: config.database.database,
          }
);
