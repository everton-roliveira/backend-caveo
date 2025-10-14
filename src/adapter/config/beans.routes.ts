import { authController, userController } from './beans.controllers';
import { AuthRoutes } from '../rest/routes/auth.routes';
import { UserRoutes } from '../rest/routes/user.routes';

const authRoutes = new AuthRoutes(authController);
const userRoutes = new UserRoutes(userController as any);

// Export individual router plus um array `routers` para facilitar o registro
// centralizado.
// Exporto o array de `Router` (instâncias de koa-router) para que o
// `registerRoutes` possa consumi-las diretamente em `/adapter/config/koa-loader.ts`.
const routers = [authRoutes.getRouter(), userRoutes.getRouter()];

export { authRoutes, routers };
