import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/auth/auth.guard';
import { User } from '../../common/auth/user.decorator';
import type { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EventsService } from './events.service';
import { Evento } from './entities/evento.entity';
import { EventoParticipante } from './entities/evento-participante.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { AddEventParticipantDto } from './dto/add-event-participant.dto';

@Controller('events')
@UseGuards(AuthGuard)
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  async listEvents(
    @User() user: SessionData,
  ): Promise<ApiResponse<Evento[]>> {
    return this.eventsService.listEvents(user);
  }

  @Get(':id')
  async getEvent(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<Evento>> {
    return this.eventsService.getEvent(user, String(id));
  }

  @Post()
  async createEvent(
    @User() user: SessionData,
    @Body() payload: CreateEventDto,
  ): Promise<ApiResponse<Evento>> {
    return this.eventsService.createEvent(user, payload);
  }

  @Put(':id')
  async updateEvent(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateEventDto,
  ): Promise<ApiResponse<Evento>> {
    return this.eventsService.updateEvent(user, String(id), payload);
  }

  @Get(':id/participants')
  async listParticipants(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<EventoParticipante[]>> {
    return this.eventsService.listParticipants(user, String(id));
  }

  @Post(':id/participants')
  async addParticipant(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: AddEventParticipantDto,
  ): Promise<ApiResponse<EventoParticipante>> {
    return this.eventsService.addParticipant(user, String(id), payload);
  }
}
