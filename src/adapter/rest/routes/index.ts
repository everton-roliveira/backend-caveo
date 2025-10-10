import type Koa from 'koa';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';

export function registerRoutes(app: Koa) {
  app.use(authRoutes.routes());
  app.use(userRoutes.routes());
}
