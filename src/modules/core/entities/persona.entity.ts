import {
  Column,
  Entity,
  Generated,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { Organizacion } from './organizacion.entity';
import { Membresia } from './membresia.entity';

@Entity({ schema: 'groupa', name: 'persona' })
export class Persona {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_persona' })
  @Generated('increment')
  idPersona: string;

  @Column({ type: 'varchar', length: 120 })
  nombres: string;

  @Column({ type: 'varchar', length: 120 })
  apellidos: string;

  @Column({ type: 'varchar', length: 60, name: 'documento_id', nullable: true })
  documentoId?: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  email?: string | null;

  @Column({ type: 'varchar', length: 60, nullable: true })
  telefono?: string | null;

  @Column({ type: 'varchar', length: 300, nullable: true })
  direccion?: string | null;

  @Column({ type: 'date', name: 'fecha_nacimiento', nullable: true })
  fechaNacimiento?: Date | null;

  @Column({ type: 'text', nullable: true })
  notas?: string | null;

  @Column({
    type: 'char',
    length: 1,
    default: () => `'A'`,
  })
  estado: string;

  @Column({
    type: 'timestamptz',
    name: 'fecha_registro',
    default: () => 'now()',
  })
  fechaRegistro: Date;

  @ManyToOne(() => Organizacion)
  organizacion: Organizacion;

  @OneToMany(() => Membresia, (m) => m.persona)
  membresias: Membresia[];
}

