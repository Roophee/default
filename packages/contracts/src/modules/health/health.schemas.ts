import { z } from 'zod';

export const HealthPingOutputSchema = z.object({
	ok: z.boolean(),
});

export type HealthPingOutput = z.infer<typeof HealthPingOutputSchema>;
