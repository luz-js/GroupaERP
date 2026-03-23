import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'auth_permiso' })
export class AuthPermiso {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id_permiso' })
  idPermiso: string;

  @Column({ type: 'varchar', length: 120, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 300, nullable: true })
  descripcion?: string | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;
}

