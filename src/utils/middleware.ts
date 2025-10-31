import cors from "@elysiajs/cors";
import openapi from "@elysiajs/openapi";
import Elysia, { NotFoundError } from "elysia";
import logixlysia from "logixlysia";

const logger = logixlysia({
  config: {
    showStartupMessage: false,
    pino: {
      level: "fatal",
    },
    logFilePath: "./logs/app.log",
    logRotation: {
      maxSize: "10m",
      interval: "1d",
      maxFiles: "7d",
      compress: true,
    },
    customLogFormat:
      "{now} {level} {duration} {method} {pathname} {status} {message} {ip}",
  },
});

export function setupMiddleware(app: Elysia) {
  app.use(cors());
  app.use(openapi());

  app.onError(({ error, set }) => {
    if (error instanceof NotFoundError) {
      set.status = 404;
    } else {
      set.status = 500;
    }
  });

  app.use(logger);

  app.onError(({ error }) => {
    if (error instanceof NotFoundError) {
      return { message: "404: Resource not found" };
    } else {
      return { message: "500: Internal Server Error" };
    }
  });
}
