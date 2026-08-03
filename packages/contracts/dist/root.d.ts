export declare const rootRouter: {
    health: {
        ping: import("@orpc/contract").ContractProcedure<import("@orpc/contract").Schema<unknown, unknown>, import("zod").ZodObject<{
            ok: import("zod").ZodBoolean;
        }, import("zod/v4/core").$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<never, never>>>, Record<never, never>>;
    };
};
export type RootRouter = typeof rootRouter;
