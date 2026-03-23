import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoreService } from './core.service';
import { OrganizationsController, PersonsController, MembershipsController } from './core.controller';
import { Organizacion } from './entities/organizacion.entity';
import { Persona } from './entities/persona.entity';
import { Membresia } from './entities/membresia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Organizacion, Persona, Membresia])],
  controllers: [OrganizationsController, PersonsController, MembershipsController],
  providers: [CoreService],
  exports: [CoreService],
})
export class CoreModule {}

