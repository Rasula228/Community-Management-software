// src/map/dto/create-map.dto.ts
import { IsNumber, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateMapDto {
  @IsNumber()
  lat: number;

  @IsNumber()
  lng: number;

  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  type?: string;

  @IsString()
  @IsOptional()
  price?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}