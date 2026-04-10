import { execSync } from "node:child_process";

const MONGO_CONTAINER_NAME = "api-control-products-mongo";
const POSTGRES_CONTAINER_NAME = "api-control-products-postgres";

const runDocker = (command: string): string => {
  return execSync(command, { stdio: ["ignore", "pipe", "pipe"] })
    .toString()
    .trim();
};

const getContainerState = (containerName: string): string => {
  return runDocker(`docker ps -a --filter "name=^/${containerName}$" --format "{{.State}}"`);
};

const ensureMongoContainer = (): void => {
  const currentState = getContainerState(MONGO_CONTAINER_NAME);

  if (currentState === "running") {
    return;
  }

  if (currentState.length > 0) {
    runDocker(`docker start ${MONGO_CONTAINER_NAME}`);
    return;
  }

  runDocker(
    ["docker run -d", `--name ${MONGO_CONTAINER_NAME}`, "-p 27017:27017", "mongo:7"].join(" ")
  );
};

const ensurePostgresContainer = (): void => {
  const currentState = getContainerState(POSTGRES_CONTAINER_NAME);

  if (currentState === "running") {
    return;
  }

  if (currentState.length > 0) {
    runDocker(`docker start ${POSTGRES_CONTAINER_NAME}`);
    return;
  }

  runDocker(
    [
      "docker run -d",
      `--name ${POSTGRES_CONTAINER_NAME}`,
      "-e POSTGRES_USER=postgres",
      "-e POSTGRES_PASSWORD=postgres",
      "-e POSTGRES_DB=api_control_products",
      "-p 5432:5432",
      "postgres:16-alpine"
    ].join(" ")
  );
};

const setDefaultDatabaseEnvs = (): void => {
  process.env.MONGO_URL ??= "mongodb://localhost:27017";
  process.env.MONGO_DB ??= "api_control_products";

  process.env.POSTGRES_HOST ??= "localhost";
  process.env.POSTGRES_PORT ??= "5432";
  process.env.POSTGRES_USER ??= "postgres";
  process.env.POSTGRES_PASSWORD ??= "postgres";
  process.env.POSTGRES_DB ??= "api_control_products";
};

export const ensureDatabaseContainers = async (): Promise<void> => {
  try {
    runDocker("docker --version");
    ensureMongoContainer();
    ensurePostgresContainer();
    setDefaultDatabaseEnvs();
  } catch (error) {
    throw new Error(
      "Nao foi possivel garantir os containers do MongoDB/PostgreSQL. Verifique se o Docker esta instalado e em execucao.",
      { cause: error }
    );
  }
};
