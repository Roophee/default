import { AppDataSource } from './data-source.js';
export { AppDataSource, createDataSource } from './data-source.js';
export { readDatabaseEnv, assertDevelopmentSafety } from './db-config.js';
export { ExampleEntity } from './entities/example.entity.js';
export async function initializeDatabase() {
    if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
    }
}
export async function destroyDatabase() {
    if (AppDataSource.isInitialized) {
        await AppDataSource.destroy();
    }
}
//# sourceMappingURL=index.js.map