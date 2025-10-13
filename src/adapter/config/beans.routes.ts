import { authController } from './beans.controllers';
import { AuthRoutes } from '../rest/routes/auth.routes';

const authRoutes = new AuthRoutes(authController);

export { authRoutes };

export default {
  authRoutes,
};
