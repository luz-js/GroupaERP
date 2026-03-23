import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'app_actividad' })
export class AppActividad {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_actividad' })
  @Generated('increment')
  idActividad: string;

  @Column({ type: 'varchar', length: 80 })
  codigo: string;

  @Column({ type: 'varchar', length: 160 })
  label: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string | null;

  @Column({ type: 'varchar', length: 300, nullable: true })
  ruta?: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  componente?: string | null;

  @Column({ type: 'bigint', name: 'id_modulo' })
  idModulo: string;

  @Column({ type: 'bigint', name: 'id_actividad_padre', nullable: true })
  idActividadPadre?: string | null;

  @Column({ type: 'int', default: () => '0' })
  orden: number;

  @Column({
    type: 'boolean',
    name: 'no_desplegable_menu',
    default: () => 'false',
  })
  noDesplegableMenu: boolean;

  @Column({
    type: 'boolean',
    name: 'es_accion',
    default: () => 'false',
  })
  esAccion: boolean;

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

