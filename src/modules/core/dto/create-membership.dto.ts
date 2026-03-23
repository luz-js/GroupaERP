import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateMembershipDto {
  @IsString()
  idPersona: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  estadoMembresia?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  categoria?: string;

  @IsOptional()
  @IsString()
  observaciones?: string;
}

