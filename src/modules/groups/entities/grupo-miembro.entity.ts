import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'grupo_miembro' })
export class GrupoMiembro {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_grupo_miembro' })
  @Generated('increment')
  idGrupoMiembro: string;

  @Column({ type: 'bigint', name: 'id_grupo' })
  idGrupo: string;

  @Column({ type: 'bigint', name: 'id_membresia' })
  idMembresia: string;

  @Column({
    type: 'varchar',
    length: 60,
    name: 'rol_en_grupo',
    nullable: true,
  })
  rolEnGrupo?: string | null;

  @Column({
    type: 'date',
    name: 'fecha_desde',
    default: () => 'CURRENT_DATE',
  })
  fechaDesde: Date;

  @Column({ type: 'date', name: 'fecha_hasta', nullable: true })
  fechaHasta?: Date | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;
}

