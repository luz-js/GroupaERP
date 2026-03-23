import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'groupa', name: 'evento_participante' })
export class EventoParticipante {
  @PrimaryColumn({ type: 'bigint', name: 'id_organizacion' })
  idOrganizacion: string;

  @PrimaryColumn({ type: 'bigint', name: 'id_evento_participante' })
  @Generated('increment')
  idEventoParticipante: string;

  @Column({ type: 'bigint', name: 'id_evento' })
  idEvento: string;

  @Column({ type: 'bigint', name: 'id_membresia' })
  idMembresia: string;

  @Column({
    type: 'varchar',
    length: 60,
    name: 'rol_en_evento',
    nullable: true,
  })
  rolEnEvento?: string | null;

  @Column({
    type: 'varchar',
    length: 20,
    name: 'estado_asistencia',
    default: () => `'confirmado'`,
  })
  estadoAsistencia: string;

  @Column({ type: 'text', nullable: true })
  notas?: string | null;
}

