import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

export const DatabaseProvider = TypeOrmModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
        const nodeEnv = configService.get<string>('NODE_ENV');

        if (nodeEnv === 'test') {
            return {
                type: 'sqljs' as const,
                autoLoadEntities: true,
                synchronize: true,
                dropSchema: true,
                location: ':memory:',
                autoSave: false,
            };
        }

        return {
            type: 'postgres' as const,
            host: configService.getOrThrow<string>('DB_HOST'),
            port: Number(configService.getOrThrow<string>('DB_PORT')),
            username: configService.getOrThrow<string>('DB_USER'),
            password: configService.getOrThrow<string>('DB_PASSWORD'),
            database: configService.getOrThrow<string>('DB_NAME'),
            autoLoadEntities: true,
            synchronize: false,
        };
    },
});