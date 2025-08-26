// src/map/map.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MapLocation } from './entities/map.entity';
import { CreateMapDto } from './dto/create-map.dto';

@Injectable()
export class MapService {
  constructor(
    @InjectRepository(MapLocation)
    private mapRepository: Repository<MapLocation>,
  ) {}

  async create(createMapDto: CreateMapDto): Promise<MapLocation> {
    const location = this.mapRepository.create({
      latitude: createMapDto.lat,      // map 'lat' to 'latitude'
      longitude: createMapDto.lng,     // map 'lng' to 'longitude'
      name: createMapDto.title,        // map 'title' to 'name'
      description: createMapDto.description,
      type: createMapDto.type,
      price: createMapDto.price,
      isActive: createMapDto.isActive
    });
    
    return this.mapRepository.save(location);
  }

  async findAll(): Promise<MapLocation[]> {
    return this.mapRepository.find();
  }

  async findOne(id: number): Promise<MapLocation> {
    return this.mapRepository.findOne({ where: { id } });
  }

  async findName(locationname: string): Promise<MapLocation>{
    return this .mapRepository.findName({ where: { name } });
  }
}