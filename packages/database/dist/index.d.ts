export { AppDataSource, createDataSource } from './data-source.js';
export { readDatabaseEnv, assertDevelopmentSafety } from './db-config.js';
export type { DatabaseEnv } from './db-config.js';
export { ExampleEntity } from './entities/example.entity.js';
export declare function initializeDatabase(): Promise<void>;
export declare function destroyDatabase(): Promise<void>;
