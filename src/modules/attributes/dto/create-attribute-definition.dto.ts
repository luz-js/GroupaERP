import {
  IsBoolean,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAttributeDefinitionDto {
  @IsString()
  @MaxLength(30)
  entidadObjetivo: string;

  @IsString()
  @MaxLength(80)
  clave: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  label?: string;

  @IsString()
  @MaxLength(20)
  tipo: string;

  @IsOptional()
  @IsBoolean()
  requerido?: boolean;

  @IsOptional()
  @IsObject()
  validaciones?: Record<string, unknown>;
}

