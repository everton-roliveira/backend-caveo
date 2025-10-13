import type Koa from "koa";
import { UserRoleEnum } from "../../persistence/entity/enum/user-role.enum";

/**
 * Middleware de desenvolvimento
 *
 * Uso:
 *   const m = new MockAuth();
 *   app.use(m.middleware());
 */
export class MockAuth {
  middleware(): Koa.Middleware {
    return async (ctx, next) => {
      const auth = ctx.headers.authorization;
      if (auth && auth.startsWith("Bearer ")) {
        const token = auth.substring(7).trim();
        // no modo mock, token é o email do usuário
        const email = token;
        const adminEmail = process.env.ADMIN_EMAIL || "admin@email.com";
        const role = email === adminEmail ? UserRoleEnum.ADMIN : UserRoleEnum.USER;
        ctx.state.user = { email, role };
      }
      await next();
    };
  }
}

export default MockAuth;
