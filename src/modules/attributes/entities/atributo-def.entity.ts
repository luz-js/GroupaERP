import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'atributo_def' })
export class AtributoDef {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_atributo' })
  @Generated('increment')
  idAtributo: string;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'entidad_objetivo',
  })
  entidadObjetivo: string;

  @Column({ type: 'varchar', length: 80 })
  clave: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  label?: string | null;

  @Column({ type: 'varchar', length: 20 })
  tipo: string;

  @Column({
    type: 'boolean',
    default: () => 'false',
  })
  requerido: boolean;

  @Column({ type: 'jsonb', nullable: true })
  validaciones?: unknown | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;
}

