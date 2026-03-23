import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { Evento } from './entities/evento.entity';
import { EventoParticipante } from './entities/evento-participante.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Evento, EventoParticipante])],
  controllers: [EventsController],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}

