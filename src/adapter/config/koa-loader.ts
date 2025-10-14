import Koa from "koa";
import bodyParser from "koa-bodyparser";
import { registerRoutes } from "../rest/routes";
import { routers } from './beans.routes';
import MockAuth from "../rest/middlewares/mock-auth";
import HttpExceptionMiddleware from "../rest/middlewares/http-exception.middleware";

export class KoaLoader {
  build() {
  const app = new Koa();
  app.use(bodyParser());
  // middleware global de tratamento de exceções
  const httpException = new HttpExceptionMiddleware();
  app.use(httpException.middleware());
    // mock auth só em desenvolvimento
    if (process.env.NODE_ENV !== "production") {
      const m = new MockAuth();
      app.use(m.middleware());
    }
    registerRoutes(app, routers);
    return app;
  }
}

export default KoaLoader;
