import Router from 'koa-router';

const router = new Router({ prefix: '/auth' });

router.post('/', async (ctx) => {
  ctx.body = { message: 'Auth route - signInOrRegister' };
});

export default router;
