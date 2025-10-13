import type Koa from "koa";
import { UserRoleEnum } from "../../persistence/entity/enum/user-role.enum";

/**
 * Middleware de desenvolvimento que popula ctx.state.user a partir do header
 * Authorization: Bearer <email>
 */
export function mockAuth(): Koa.Middleware {
  return async (ctx, next) => {
    const auth = ctx.headers.authorization;
    if (auth && auth.startsWith("Bearer ")) {
      const token = auth.substring(7).trim();
      // no modo mock, token é o email do usuário
      const email = token;
      const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
      const role = email === adminEmail ? UserRoleEnum.ADMIN : UserRoleEnum.USER;
      ctx.state.user = { email, role };
    }
    await next();
  };
}
