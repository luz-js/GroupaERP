import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'app_modulo' })
export class AppModulo {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_modulo' })
  @Generated('increment')
  idModulo: string;

  @Column({ type: 'varchar', length: 40 })
  codigo: string;

  @Column({ type: 'varchar', length: 120 })
  nombre: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  icono?: string | null;

  @Column({ type: 'int', default: () => '0' })
  orden: number;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;
}

