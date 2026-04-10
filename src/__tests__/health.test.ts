import { describe, test } from "vitest";
import { GenericContainer } from "testcontainers";

describe("testcontainers", () => {
  test("deve iniciar o testecontainer", async () => {
    const container = await new GenericContainer("redis:7-alpine").withExposedPorts(6379).start();
    await container.stop();
  });
});
