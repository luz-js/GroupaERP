import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateContributionTypeDto {
  @IsString()
  @MaxLength(200)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  periodicidad?: string;
}

