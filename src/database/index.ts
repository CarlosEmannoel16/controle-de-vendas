import { mongoDataSource } from "./mongo-data-source";
import { postgresDataSource } from "./postgres-data-source";

export const connectDatabases = async (): Promise<void> => {
  const initResults = await Promise.allSettled([
    postgresDataSource.initialize(),
    mongoDataSource.initialize()
  ]);

  const rejected = initResults.filter(
    (result): result is PromiseRejectedResult => result.status === "rejected"
  );

  if (rejected.length > 0) {
    throw new Error(
      `Erro ao conectar banco(s): ${rejected
        .map((result) => result.reason?.message ?? "erro desconhecido")
        .join(" | ")}`
    );
  }

  await postgresDataSource.runMigrations();
};
