import { AppDataSource } from './data-source.js';

async function main(): Promise<void> {
	await AppDataSource.initialize();
	await AppDataSource.runMigrations();
	await AppDataSource.destroy();
}

main().catch((error: unknown) => {
	console.error(error);
	process.exit(1);
});
