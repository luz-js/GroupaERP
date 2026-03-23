import { IsOptional, IsString, MaxLength } from 'class-validator';

export class AddGroupMemberDto {
  @IsString()
  idMembresia: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  rolEnGrupo?: string;
}

