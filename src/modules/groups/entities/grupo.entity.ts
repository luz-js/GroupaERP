import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'grupo' })
export class Grupo {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_grupo' })
  @Generated('increment')
  idGrupo: string;

  @Column({ type: 'varchar', length: 200 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string | null;

  @Column({
    type: 'varchar',
    length: 60,
    name: 'tipo_grupo',
    default: () => `'general'`,
  })
  tipoGrupo: string;

  @Column({ type: 'bigint', name: 'id_grupo_padre', nullable: true })
  idGrupoPadre?: string | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;

  @Column({
    type: 'timestamptz',
    name: 'fecha_creacion',
    default: () => 'now()',
  })
  fechaCreacion: Date;
}

