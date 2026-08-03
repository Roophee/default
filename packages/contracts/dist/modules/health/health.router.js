import { oc } from '@orpc/contract';
import { HealthPingOutputSchema } from './health.schemas.js';
export const healthRouter = oc.router({
    ping: oc
        .route({ method: 'GET', path: '/ping' })
        .output(HealthPingOutputSchema),
});
//# sourceMappingURL=health.router.js.map