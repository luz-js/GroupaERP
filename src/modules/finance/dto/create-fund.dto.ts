import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFundDto {
  @IsString()
  @MaxLength(200)
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}

