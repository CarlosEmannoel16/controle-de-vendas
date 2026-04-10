import "reflect-metadata";
import { DataSource } from "typeorm";
import { CustomerMongoEntity } from "./entities/mongo/customer.mongo.entity";
import { OrderMongoEntity } from "./entities/mongo/order.mongo.entity";
import { OrderStatusMongoEntity } from "./entities/mongo/order-status.mongo.entity";
import { ProductMongoEntity } from "./entities/mongo/product.mongo.entity";

export const mongoDataSource = new DataSource({
  type: "mongodb",
  url: process.env.MONGO_URL,
  database: process.env.MONGO_DB,
  entities: [ProductMongoEntity, CustomerMongoEntity, OrderStatusMongoEntity, OrderMongoEntity],
  synchronize: false,
  logging: false
});
