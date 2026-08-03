import { oc } from '@orpc/contract';
import { healthRouter } from './modules/health/health.router.js';
const baseContract = oc.prefix('/api/v1');
export const rootRouter = baseContract.router({
    health: healthRouter,
});
//# sourceMappingURL=root.js.map