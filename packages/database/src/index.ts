import { AppDataSource } from './data-source.js';

export { AppDataSource, createDataSource } from './data-source.js';
export { readDatabaseEnv, assertDevelopmentSafety } from './db-config.js';
export type { DatabaseEnv } from './db-config.js';
export { ExampleEntity } from './entities/example.entity.js';

export async function initializeDatabase(): Promise<void> {
	if (!AppDataSource.isInitialized) {
		await AppDataSource.initialize();
	}
}

export async function destroyDatabase(): Promise<void> {
	if (AppDataSource.isInitialized) {
		await AppDataSource.destroy();
	}
}
