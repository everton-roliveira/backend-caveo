import Router from 'koa-router';
import { authController, userController } from './beans.controllers';
import { AuthRoutes } from '../rest/routes/auth.routes';
import { UserRoutes } from '../rest/routes/user.routes';
import { authenticationMiddleware } from './beans.middlewares';

const authRoutes = new AuthRoutes(authController);
const userRoutes = new UserRoutes(userController);

// Router protegido: aplica autenticação e monta as rotas do UserRoutes
const protectedUsersRouter = new Router();
protectedUsersRouter.use(authenticationMiddleware.middleware());
protectedUsersRouter.use(userRoutes.getRouter().routes(), userRoutes.getRouter().allowedMethods());

// Export individual router plus um array `routers` para facilitar o registro
// centralizado.
// Exporto o array de `Router` (instâncias de koa-router) para que o
// `registerRoutes` possa consumi-las diretamente em `/adapter/config/koa-loader.ts`.
const routers = [authRoutes.getRouter(), protectedUsersRouter];

export { routers };
