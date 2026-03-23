import {
  Column,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'auth_rol_permiso' })
export class AuthRolPermiso {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_rol_sistema' })
  idRolSistema: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_permiso' })
  idPermiso: string;
}

