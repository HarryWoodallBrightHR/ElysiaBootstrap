import node from "@elysiajs/node";
import Elysia, { NotFoundError, status } from "elysia";

const route = new Elysia({ adapter: node() });

route.get("/data", (ctx) => {
  return { message: "Data received" };
});

route
  .onError(({ code, status, set }) => {
    if (code === "NOT_FOUND") return status(404, "Not Found :(");
  })
  .get("/testError", () => {
    var error = new NotFoundError();
    error.status = 1002;
    error.code = "NOT_FOUND";
    throw error;
  });

export default route;
