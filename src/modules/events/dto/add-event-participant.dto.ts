import { IsOptional, IsString, MaxLength } from 'class-validator';

export class AddEventParticipantDto {
  @IsString()
  idMembresia: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  rolEnEvento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  estadoAsistencia?: string;

  @IsOptional()
  @IsString()
  notas?: string;
}

