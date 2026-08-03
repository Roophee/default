export type DatabaseEnv = {
	host: string;
	port: number;
	database: string;
	appUser: string;
	appPassword: string;
	adminUser: string;
	adminPassword: string;
};

function readRequired(name: string, value: string | undefined, fallback?: string): string {
	const resolved = value ?? fallback;
	if (!resolved) {
		throw new Error(`${name} is not set`);
	}
	return resolved;
}

export function readDatabaseEnv(): DatabaseEnv {
	const appPassword = readRequired('DB_USER_PASSWORD', process.env.DB_USER_PASSWORD, 'changeme');

	return {
		host: process.env.DB_HOST ?? 'localhost',
		port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
		database: readRequired('DB_NAME', process.env.DB_NAME, 'app_db'),
		appUser: readRequired('DB_USER_NAME', process.env.DB_USER_NAME, 'app_user'),
		appPassword,
		adminUser: process.env.DB_ADMIN_USER ?? 'postgres',
		adminPassword: process.env.DB_ADMIN_PASSWORD ?? appPassword,
	};
}

export function assertDevelopmentSafety(): void {
	if (process.env.NODE_ENV === 'production') {
		throw new Error('Refusing to run database setup in production.');
	}
}
