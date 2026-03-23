import {
  Column,
  Entity,
  Generated,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { Persona } from './persona.entity';

@Entity({ schema: 'groupa', name: 'membresia' })
export class Membresia {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_membresia' })
  @Generated('increment')
  idMembresia: string;

  @Column({ type: 'bigint', name: 'id_persona' })
  idPersona: string;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'estado_membresia',
    default: () => `'activo'`,
  })
  estadoMembresia: string;

  @Column({
    type: 'date',
    name: 'fecha_ingreso',
    default: () => 'CURRENT_DATE',
  })
  fechaIngreso: Date;

  @Column({ type: 'date', name: 'fecha_salida', nullable: true })
  fechaSalida?: Date | null;

  @Column({ type: 'varchar', length: 60, nullable: true })
  categoria?: string | null;

  @Column({ type: 'jsonb', nullable: true })
  tags?: unknown | null;

  @Column({ type: 'text', nullable: true })
  observaciones?: string | null;

  @ManyToOne(() => Persona, (p) => p.membresias)
  persona: Persona;
}

