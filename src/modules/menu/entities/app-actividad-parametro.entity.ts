import {
  Column,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'app_actividad_parametro' })
export class AppActividadParametro {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_actividad' })
  idActividad: string;

  @PrimaryColumn({ type: 'varchar', length: 80, name: 'parametro' })
  parametro: string;

  @Column({ type: 'varchar', length: 300, nullable: true })
  descripcion?: string | null;

  @Column({ type: 'varchar', length: 20, default: () => `'texto'` })
  tipo: string;

  @Column({ type: 'text', name: 'valor_inicial', nullable: true })
  valorInicial?: string | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;

  @Column({ type: 'int', default: () => '0' })
  orden: number;
}

