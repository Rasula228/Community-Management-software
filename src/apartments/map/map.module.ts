// src/map/map.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MapService } from './map.service';
import { MapController } from './map.controller';
import { MapLocation } from './entities/map.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MapLocation])],
  controllers: [MapController],
  providers: [MapService],
})
export class MapModule {}