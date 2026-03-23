import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { AuthUsuario } from './auth-usuario.entity';

@Entity({ schema: 'groupa', name: 'auth_usuario_org' })
export class AuthUsuarioOrg {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_usuario' })
  idUsuario: string;

  @Column({ type: 'char', length: 1, default: () => `'A'` })
  estado: string;

  @Column({
    type: 'timestamptz',
    name: 'fecha_alta',
    default: () => 'now()',
  })
  fechaAlta: Date;

  @ManyToOne(() => AuthUsuario, (u) => u.organizaciones, { eager: true })
  @JoinColumn({ name: 'id_usuario', referencedColumnName: 'idUsuario' })
  usuario: AuthUsuario;
}

