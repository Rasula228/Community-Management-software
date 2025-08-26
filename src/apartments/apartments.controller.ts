import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApartmentsService } from './apartments.service';
import { Apartment } from './entities/apartment.entity';
import { CreateApartmentDto } from './dto/create-apartment.dto';
import { UpdateApartmentDto } from './dto/update-apartment.dto';

@Controller('apartments')
export class ApartmentsController {
  constructor(private readonly apartmentsService: ApartmentsService) {}

  @Get()
  findAll(): Promise<Apartment[]> {
    return this.apartmentsService.findAll();
  }

  @Get('search')
  search(
    @Query('q') searchTerm: string,
    @Query('minPrice') minPrice: number,
    @Query('maxPrice') maxPrice: number,
    @Query('minRooms') minRooms: number,
    @Query('maxRooms') maxRooms: number,
  ): Promise<Apartment[]> {
    return this.apartmentsService.search(
      searchTerm,
      minPrice,
      maxPrice,
      minRooms,
      maxRooms,
    );
  }

  @Get('nearby')
  findNearby(
    @Query('lat', ParseIntPipe) lat: number,
    @Query('lng', ParseIntPipe) lng: number, // longitude//
    @Query('radius') radius: number = 10,
  ): Promise<Apartment[]> {
    return this.apartmentsService.findByLocation(lat, lng, radius);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Apartment> {
    return this.apartmentsService.findOne(id);
  }


   @Get(':name')
  findName(@Param('name', ParseIntPipe) name: string): Promise<Apartment> {
    return this.apartmentsService.findName(name);
  }


  @Post()
  create(@Body() createApartmentDto: CreateApartmentDto): Promise<Apartment> {
    return this.apartmentsService.create(createApartmentDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateApartmentDto: UpdateApartmentDto,
  ): Promise<Apartment> {
    return this.apartmentsService.update(id, updateApartmentDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.apartmentsService.remove(id);
  }
}