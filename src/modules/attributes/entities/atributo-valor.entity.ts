import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'atributo_valor' })
export class AtributoValor {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_valor' })
  @Generated('increment')
  idValor: string;

  @Column({ type: 'bigint', name: 'id_atributo' })
  idAtributo: string;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'entidad_objetivo',
  })
  entidadObjetivo: string;

  @Column({ type: 'bigint', name: 'id_objetivo' })
  idObjetivo: string;

  @Column({ type: 'text', name: 'valor_texto', nullable: true })
  valorTexto?: string | null;

  @Column({
    type: 'numeric',
    precision: 18,
    scale: 4,
    name: 'valor_numero',
    nullable: true,
  })
  valorNumero?: string | null;

  @Column({ type: 'date', name: 'valor_fecha', nullable: true })
  valorFecha?: Date | null;

  @Column({ type: 'boolean', name: 'valor_boolean', nullable: true })
  valorBoolean?: boolean | null;

  @Column({ type: 'jsonb', name: 'valor_json', nullable: true })
  valorJson?: unknown | null;
}

