import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Apartment } from './apartments/entities/apartment.entity';
import { ApartmentsModule } from './apartments/apartments.module';
import { MapLocation } from './apartments/map/entities/map.entity';
import { MapModule } from './apartments/map/map.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Add this to make ConfigModule available globally
      envFilePath: '.env', // Specify the env file path
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST', '127.0.0.1'),
        port: configService.get('DB_PORT', 3306),
        username: configService.get('DB_USERNAME', 'root'),
        password: configService.get('DB_PASSWORD', ''),
        database: configService.get('DB_DATABASE', 'real_estate_db'), // Changed from DB_NAME to DB_DATABASE
        entities: [Apartment,MapLocation], // Use Apartment entity instead of MapLocation
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    ApartmentsModule,
    MapModule // Use ApartmentsModule instead of MapModule
  ],
})
export class AppModule {}