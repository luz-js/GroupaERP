import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'organizacion' })
export class Organizacion {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @Column({ type: 'varchar', length: 200 })
  nombre: string;

  @Column({ type: 'char', length: 1, default: () => `'A'` })
  estado: string;
}

