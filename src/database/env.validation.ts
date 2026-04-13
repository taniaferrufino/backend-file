export function validateEnvironment(environment: Record<string, unknown>) {
    const nodeEnv = String(environment.NODE_ENV ?? 'development');

    if (nodeEnv === 'test') {
        return {
            ...environment,
            NODE_ENV: nodeEnv,
            PORT: environment.PORT ?? '3000',
        };
    }

    const requiredVariables = [
        'DB_HOST',
        'DB_PORT',
        'DB_USER',
        'DB_PASSWORD',
        'DB_NAME',
    ];
    const missingVariables = requiredVariables.filter(
        (variable) => !environment[variable],
    );

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missingVariables.join(', ')}`,
        );
    }

    return {
        ...environment,
        NODE_ENV: nodeEnv,
        PORT: environment.PORT ?? '3000',
    };
}