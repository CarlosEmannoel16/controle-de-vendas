import "reflect-metadata";
import "dotenv/config";
import { app } from "./app";
import { connectDatabases } from "./database";
import { ensureDatabaseContainers } from "./database/ensure-database-containers";

const PORT = Number(process.env.PORT ?? 3000);

const bootstrap = async (): Promise<void> => {
  try {
    console.log("Starting API...");
    console.log("Ensuring database containers are running...");
    await ensureDatabaseContainers();
    console.log("Database containers are running. Connecting to databases...");
    await connectDatabases();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start API:", error);
    process.exit(1);
  }
};

void bootstrap();
