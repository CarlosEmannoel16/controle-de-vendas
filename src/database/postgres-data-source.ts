import "reflect-metadata";
import { join } from "node:path";
import { DataSource } from "typeorm";
import { SessionPostgresEntity } from "./entities/postgres/session.postgres.entity";
import { UserPostgresEntity } from "./entities/postgres/user.postgres.entity";

export const postgresDataSource = new DataSource({
  type: "postgres",
  host: process.env.POSTGRES_HOST ?? "localhost",
  port: Number(process.env.POSTGRES_PORT ?? 5432),
  username: String(process.env.POSTGRES_USER ?? "postgres"),
  password: String(process.env.POSTGRES_PASSWORD ?? "postgres"),
  database: String(process.env.POSTGRES_DB ?? "api_control_products"),
  entities: [UserPostgresEntity, SessionPostgresEntity],
  migrations: [join(__dirname, "migrations/*.{ts,js}")],
  synchronize: false,
  logging: false
});
