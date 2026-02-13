// server.ts
import { createServer } from "./app.js";

const server = createServer({
    logger: {
        level: "info",
        transport: {
            target: "pino-pretty",
        },
    },
});

server.listen({ port: 3000 }, (err, address) => {
    if (err) {
        server.log.error(err);
        process.exit(1);
    }
    console.log(`Server listening at ${address}`);
});
