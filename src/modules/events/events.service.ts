import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EntityNotFoundError } from '../../common/http/api-error';
import { Evento } from './entities/evento.entity';
import { EventoParticipante } from './entities/evento-participante.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { AddEventParticipantDto } from './dto/add-event-participant.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Evento)
    private readonly eventoRepo: Repository<Evento>,
    @InjectRepository(EventoParticipante)
    private readonly participanteRepo: Repository<EventoParticipante>,
  ) {}

  async listEvents(session: SessionData): Promise<ApiResponse<Evento[]>> {
    const data = await this.eventoRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { fechaInicio: 'DESC' },
    });

    return {
      error: false,
      data,
      message: 'Events retrieved successfully',
      status: 200,
    };
  }

  async getEvent(
    session: SessionData,
    idEvento: string,
  ): Promise<ApiResponse<Evento>> {
    const evento = await this.eventoRepo.findOne({
      where: { idOrganizacion: session.businessId, idEvento },
    });

    if (!evento) {
      throw new EntityNotFoundError('Evento');
    }

    return {
      error: false,
      data: evento,
      message: 'Event retrieved successfully',
      status: 200,
    };
  }

  async createEvent(
    session: SessionData,
    payload: CreateEventDto,
  ): Promise<ApiResponse<Evento>> {
    const evento = this.eventoRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
      tipoEvento: payload.tipoEvento ?? 'general',
      fechaInicio: new Date(payload.fechaInicio),
      fechaFin: payload.fechaFin ? new Date(payload.fechaFin) : undefined,
    } as unknown as Evento);

    const saved = await this.eventoRepo.save(evento);

    return {
      error: false,
      data: saved,
      message: 'Event created successfully',
      status: 201,
    };
  }

  async updateEvent(
    session: SessionData,
    idEvento: string,
    payload: UpdateEventDto,
  ): Promise<ApiResponse<Evento>> {
    const existing = await this.eventoRepo.findOne({
      where: { idOrganizacion: session.businessId, idEvento },
    });

    if (!existing) {
      throw new EntityNotFoundError('Evento');
    }

    const updated = await this.eventoRepo.save({
      ...existing,
      ...payload,
      fechaInicio: payload.fechaInicio
        ? new Date(payload.fechaInicio)
        : existing.fechaInicio,
      fechaFin:
        payload.fechaFin !== undefined
          ? payload.fechaFin
            ? new Date(payload.fechaFin)
            : null
          : existing.fechaFin,
    } as unknown as Evento);

    return {
      error: false,
      data: updated,
      message: 'Event updated successfully',
      status: 200,
    };
  }

  async listParticipants(
    session: SessionData,
    idEvento: string,
  ): Promise<ApiResponse<EventoParticipante[]>> {
    const data = await this.participanteRepo.find({
      where: { idOrganizacion: session.businessId, idEvento },
    });

    return {
      error: false,
      data,
      message: 'Event participants retrieved successfully',
      status: 200,
    };
  }

  async addParticipant(
    session: SessionData,
    idEvento: string,
    payload: AddEventParticipantDto,
  ): Promise<ApiResponse<EventoParticipante>> {
    const evento = await this.eventoRepo.findOne({
      where: { idOrganizacion: session.businessId, idEvento },
    });

    if (!evento) {
      throw new EntityNotFoundError('Evento');
    }

    const participante = this.participanteRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
      idEvento,
      estadoAsistencia: payload.estadoAsistencia ?? 'confirmado',
    });

    const saved = await this.participanteRepo.save(participante);

    return {
      error: false,
      data: saved,
      message: 'Event participant added successfully',
      status: 201,
    };
  }
}

