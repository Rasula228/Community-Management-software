// src/map/map.controller.ts
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { MapService } from './map.service';
import { CreateMapDto } from './dto/create-map.dto'; // leaflet map plug-in//
import { MapLocation } from './entities/map.entity';
@Controller('map')  
export class MapController {
  constructor(private readonly mapService: MapService) {}

  @Post()
  create(@Body() createMapDto: CreateMapDto): Promise<MapLocation> {
    return this.mapService.create(createMapDto);
  }

  @Get()
  findAll(): Promise<MapLocation[]> {
    return this.mapService.findAll();
  }

  @Get('id/:id') // add a prefix to avoid conflict
  findOne(@Param('id') id: string): Promise<MapLocation> {
    return this.mapService.findOne(+id);
  }

  @Get('name/:name') 
  findName(@Param('name') name: string): Promise<MapLocation> {
    return this.mapService.findName(name); // name is string, no +
  }
}
