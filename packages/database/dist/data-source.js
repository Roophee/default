import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { readDatabaseEnv } from './db-config.js';
import { ExampleEntity } from './entities/example.entity.js';
export function createDataSource() {
    const env = readDatabaseEnv();
    return new DataSource({
        type: 'postgres',
        host: env.host,
        port: env.port,
        username: env.appUser,
        password: env.appPassword,
        database: env.database,
        entities: [ExampleEntity],
        migrations: ['dist/migrations/*.js'],
        synchronize: false,
    });
}
export const AppDataSource = createDataSource();
//# sourceMappingURL=data-source.js.map