import {
  Column,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'auth_usuario_rol' })
export class AuthUsuarioRol {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_usuario' })
  idUsuario: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_rol_sistema' })
  idRolSistema: string;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;

  @Column({
    type: 'timestamptz',
    name: 'fecha_asignacion',
    default: () => 'now()',
  })
  fechaAsignacion: Date;
}

