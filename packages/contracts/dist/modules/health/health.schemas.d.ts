import { z } from 'zod';
export declare const HealthPingOutputSchema: z.ZodObject<{
    ok: z.ZodBoolean;
}, z.core.$strip>;
export type HealthPingOutput = z.infer<typeof HealthPingOutputSchema>;
