import Koa from "koa";
import bodyParser from "koa-bodyparser";
import HttpExceptionMiddleware from "../rest/middlewares/http-exception.middleware";
import { registerRoutes } from "../rest/routes";
import { routers } from './beans.routes';

export class KoaLoader {
  build() {
  const app = new Koa();
  app.use(bodyParser());
  // middleware global de tratamento de exceções
  const httpException = new HttpExceptionMiddleware();
  app.use(httpException.middleware());
    registerRoutes(app, routers);
    return app;
  }
}

export default KoaLoader;
