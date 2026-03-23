import {
  Column,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'app_actividad_usuario_override' })
export class AppActividadUsuarioOverride {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_usuario' })
  idUsuario: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_actividad' })
  idActividad: string;

  @Column({
    type: 'boolean',
    name: 'allow_access',
    default: () => 'false',
  })
  allowAccess: boolean;

  @Column({
    type: 'boolean',
    name: 'deny_access',
    default: () => 'false',
  })
  denyAccess: boolean;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;

  @Column({ type: 'text', nullable: true })
  nota?: string | null;

  @Column({
    type: 'timestamptz',
    name: 'fecha_creacion',
    default: () => 'now()',
  })
  fechaCreacion: Date;
}

