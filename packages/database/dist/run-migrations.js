import { AppDataSource } from './data-source.js';
async function main() {
    await AppDataSource.initialize();
    await AppDataSource.runMigrations();
    await AppDataSource.destroy();
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=run-migrations.js.map