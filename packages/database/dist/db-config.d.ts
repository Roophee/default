export type DatabaseEnv = {
    host: string;
    port: number;
    database: string;
    appUser: string;
    appPassword: string;
    adminUser: string;
    adminPassword: string;
};
export declare function readDatabaseEnv(): DatabaseEnv;
export declare function assertDevelopmentSafety(): void;
