import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'contribucion' })
export class Contribucion {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_contribucion' })
  @Generated('increment')
  idContribucion: string;

  @Column({ type: 'bigint', name: 'id_membresia', nullable: true })
  idMembresia?: string | null;

  @Column({
    type: 'bigint',
    name: 'id_tipo_contribucion',
  })
  idTipoContribucion: string;

  @Column({ type: 'bigint', name: 'id_fondo' })
  idFondo: string;

  @Column({
    type: 'numeric',
    precision: 18,
    scale: 2,
  })
  monto: string;

  @Column({
    type: 'varchar',
    length: 10,
    default: () => `'DOP'`,
  })
  moneda: string;

  @Column({
    type: 'timestamptz',
    default: () => 'now()',
  })
  fecha: Date;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'metodo_pago',
    nullable: true,
  })
  metodoPago?: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  referencia?: string | null;

  @Column({
    type: 'varchar',
    length: 20,
    default: () => `'registrada'`,
  })
  estado: string;

  @Column({ type: 'text', nullable: true })
  notas?: string | null;
}

