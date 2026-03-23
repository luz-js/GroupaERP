import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'evento' })
export class Evento {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_evento' })
  @Generated('increment')
  idEvento: string;

  @Column({ type: 'varchar', length: 200 })
  titulo: string;

  @Column({
    type: 'varchar',
    length: 60,
    name: 'tipo_evento',
    default: () => `'general'`,
  })
  tipoEvento: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string | null;

  @Column({ type: 'timestamptz', name: 'fecha_inicio' })
  fechaInicio: Date;

  @Column({ type: 'timestamptz', name: 'fecha_fin', nullable: true })
  fechaFin?: Date | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  ubicacion?: string | null;

  @Column({ type: 'bigint', name: 'id_grupo', nullable: true })
  idGrupo?: string | null;

  @Column({
    type: 'bigint',
    name: 'id_responsable_membresia',
    nullable: true,
  })
  idResponsableMembresia?: string | null;

  @Column({
    type: 'varchar',
    length: 20,
    default: () => `'programado'`,
  })
  estado: string;
}

