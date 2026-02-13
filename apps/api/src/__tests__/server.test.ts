import { describe, it, expect, beforeAll, afterAll } from "@jest/globals";
import { createServer } from "../app";

describe("Server", () => {
  let app: ReturnType<typeof createServer>;

  beforeAll(async () => {
    app = createServer();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should return hello world", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/",
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ hello: "world" });
  });
});
