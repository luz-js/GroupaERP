import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreatePersonDto {
  @IsString()
  @MaxLength(120)
  nombres: string;

  @IsString()
  @MaxLength(120)
  apellidos: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  documentoId?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(200)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  telefono?: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  direccion?: string;

  @IsOptional()
  @IsString()
  notas?: string;
}

