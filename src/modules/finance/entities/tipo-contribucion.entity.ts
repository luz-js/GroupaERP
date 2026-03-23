import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'tipo_contribucion' })
export class TipoContribucion {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_tipo_contribucion' })
  @Generated('increment')
  idTipoContribucion: string;

  @Column({ type: 'varchar', length: 200 })
  nombre: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  periodicidad?: string | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;
}

