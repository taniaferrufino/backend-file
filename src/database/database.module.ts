import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnvironment } from '../config/env.validation';
import { DatabaseProvider } from './.provider/database.provider';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
            validate: validateEnvironment,
        }),
        DatabaseProvider,
    ],
    exports: [DatabaseProvider],
})
export class DatabaseModule { }