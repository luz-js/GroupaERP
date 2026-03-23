import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class LoginDto {
  @IsString()
  @MaxLength(80)
  username: string;

  // Por ahora el modelo DDL no incluye password; se añade aquí
  // para futura extensión con credenciales locales.
  @IsOptional()
  @IsString()
  password?: string;

  // Organización a la que se quiere acceder
  @Type(() => Number)
  @IsInt()
  @Min(1)
  organizationId: number;
}

