import { Elysia, t } from "elysia";
import { node } from "@elysiajs/node";
import route from "./routes/my-route";
import { setupMiddleware } from "./utils/middleware";

const app = new Elysia({ adapter: node() });
setupMiddleware(app);

app.get("/", () => "Hello World", {
  response: {
    200: t.String(),
  },
});
app.use(route);

app.listen(process.env.PORT || 3000, ({ hostname, port }) => {
  console.log(`App running at http://${hostname}:${port}`);
  console.log(`API docs available at http://${hostname}:${port}/openapi`);
});
