import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AuthUsuarioOrg } from './auth-usuario-org.entity';

@Entity({ schema: 'groupa', name: 'auth_usuario' })
export class AuthUsuario {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id_usuario' })
  idUsuario: string;

  @Column({ type: 'varchar', length: 80, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  email?: string | null;

  @Column({ type: 'char', length: 1, default: () => `'A'` })
  estado: string;

  @Column({
    type: 'timestamptz',
    name: 'fecha_creacion',
    default: () => 'now()',
  })
  fechaCreacion: Date;

  @OneToMany(() => AuthUsuarioOrg, (uo) => uo.usuario)
  organizaciones: AuthUsuarioOrg[];
}

