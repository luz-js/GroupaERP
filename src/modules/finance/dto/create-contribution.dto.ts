import {
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateContributionDto {
  @IsOptional()
  @IsString()
  idMembresia?: string;

  @IsString()
  idTipoContribucion: string;

  @IsString()
  idFondo: string;

  @IsNumberString()
  @IsNotEmpty()
  monto: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  moneda?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  metodoPago?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  referencia?: string;

  @IsOptional()
  @IsString()
  notas?: string;
}

