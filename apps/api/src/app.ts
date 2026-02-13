// app.ts
import fastify, { FastifyInstance, FastifyServerOptions } from "fastify";

export function createServer(opts: FastifyServerOptions = {}): FastifyInstance {
  const app = fastify(opts);

  app.get("/", async () => {
    return { hello: "world" };
  });

  return app;
}
