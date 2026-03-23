import {
  IsBoolean,
  IsNumberString,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAttributeValueDto {
  @IsString()
  idAtributo: string;

  @IsString()
  @MaxLength(30)
  entidadObjetivo: string;

  @IsString()
  idObjetivo: string;

  @IsOptional()
  @IsString()
  valorTexto?: string;

  @IsOptional()
  @IsNumberString()
  valorNumero?: string;

  @IsOptional()
  @IsString()
  valorFecha?: string;

  @IsOptional()
  @IsBoolean()
  valorBoolean?: boolean;

  @IsOptional()
  valorJson?: unknown;
}

