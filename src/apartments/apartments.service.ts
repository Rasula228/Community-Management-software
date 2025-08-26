import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between } from 'typeorm';
import { Apartment } from './entities/apartment.entity';

@Injectable()
export class ApartmentsService {
  findName: any;
  constructor(
    @InjectRepository(Apartment)
    private apartmentsRepository: Repository<Apartment>,
  ) {}

  async findAll(): Promise<Apartment[]> {
    return this.apartmentsRepository.find({ 
      where: { isActive: true },
      order: { createdAt: 'DESC' } 
    });
  }

  async findOne(id: number): Promise<Apartment> {
    return this.apartmentsRepository.findOne({ 
      where: { id, isActive: true } 
    });
  }

  async create(apartmentData: Partial<Apartment>): Promise<Apartment> {
    const apartment = this.apartmentsRepository.create(apartmentData);
    return await this.apartmentsRepository.save(apartment);
  }

  async update(id: number, updateData: Partial<Apartment>): Promise<Apartment> {
    await this.apartmentsRepository.update(id, updateData);
    return this.apartmentsRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    // Soft delete by setting isActive to false
    await this.apartmentsRepository.update(id, { isActive: false });
  }

  async search(
    searchTerm?: string,
    minPrice?: number,
    maxPrice?: number,
    minRooms?: number,
    maxRooms?: number,
  ): Promise<Apartment[]> {
    const queryBuilder = this.apartmentsRepository
      .createQueryBuilder('apartment')
      .where('apartment.isActive = :isActive', { isActive: true });

    if (searchTerm) {
      queryBuilder.andWhere(
        '(apartment.name LIKE :searchTerm OR apartment.address LIKE :searchTerm OR apartment.description LIKE :searchTerm)',
        { searchTerm: `%${searchTerm}%` }
      );
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      queryBuilder.andWhere('apartment.price BETWEEN :minPrice AND :maxPrice', {
        minPrice: minPrice || 0,
        maxPrice: maxPrice || Number.MAX_SAFE_INTEGER,
      });
    }

    if (minRooms !== undefined || maxRooms !== undefined) {
      queryBuilder.andWhere('apartment.roomCount BETWEEN :minRooms AND :maxRooms', {
        minRooms: minRooms || 0,
        maxRooms: maxRooms || Number.MAX_SAFE_INTEGER,
      });
    }

    return queryBuilder.getMany();
  }

  async findByLocation(lat: number, lng: number, radius: number = 10): Promise<Apartment[]> {
    // Haversine formula for distance calculation
    return this.apartmentsRepository
      .createQueryBuilder('apartment')
      .where('apartment.isActive = :isActive', { isActive: true })
      .andWhere(
        `(6371 * acos(cos(radians(:lat)) * cos(radians(apartment.latitude)) * cos(radians(apartment.longitude) - radians(:lng)) + sin(radians(:lat)) * sin(radians(apartment.latitude)))) < :radius`,
        { lat, lng, radius },
      )
      .getMany();
  }
}