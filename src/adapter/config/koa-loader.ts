import Koa from "koa";
import bodyParser from "koa-bodyparser";
import { registerRoutes } from "../rest/routes";

export function createApp() {
  const app = new Koa();
  app.use(bodyParser());
  registerRoutes(app);
  return app;
}
