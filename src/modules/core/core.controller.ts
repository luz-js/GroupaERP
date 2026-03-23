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
import { CoreService } from './core.service';
import { Organizacion } from './entities/organizacion.entity';
import { Persona } from './entities/persona.entity';
import { Membresia } from './entities/membresia.entity';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { UpdateMembershipDto } from './dto/update-membership.dto';

@Controller('organizations')
@UseGuards(AuthGuard)
export class OrganizationsController {
  constructor(private readonly coreService: CoreService) {}

  @Get()
  async listOrganizations(): Promise<ApiResponse<Organizacion[]>> {
    return this.coreService.listOrganizations();
  }
}

@Controller('persons')
@UseGuards(AuthGuard)
export class PersonsController {
  constructor(private readonly coreService: CoreService) {}

  @Get()
  async listPersons(
    @User() user: SessionData,
  ): Promise<ApiResponse<Persona[]>> {
    return this.coreService.listPersons(user);
  }

  @Get(':id')
  async getPerson(
    @User() user: SessionData,
    @Param('id') id: string,
  ): Promise<ApiResponse<Persona>> {
    return this.coreService.getPerson(user, id);
  }

  @Post()
  async createPerson(
    @User() user: SessionData,
    @Body() payload: CreatePersonDto,
  ): Promise<ApiResponse<Persona>> {
    return this.coreService.createPerson(user, payload);
  }

  @Put(':id')
  async updatePerson(
    @User() user: SessionData,
    @Param('id') id: string,
    @Body() payload: UpdatePersonDto,
  ): Promise<ApiResponse<Persona>> {
    return this.coreService.updatePerson(user, id, payload);
  }
}

@Controller('memberships')
@UseGuards(AuthGuard)
export class MembershipsController {
  constructor(private readonly coreService: CoreService) {}

  @Get()
  async listMemberships(
    @User() user: SessionData,
  ): Promise<ApiResponse<Membresia[]>> {
    return this.coreService.listMemberships(user);
  }

  @Get(':id')
  async getMembership(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<Membresia>> {
    return this.coreService.getMembership(user, String(id));
  }

  @Post()
  async createMembership(
    @User() user: SessionData,
    @Body() payload: CreateMembershipDto,
  ): Promise<ApiResponse<Membresia>> {
    return this.coreService.createMembership(user, payload);
  }

  @Put(':id')
  async updateMembership(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateMembershipDto,
  ): Promise<ApiResponse<Membresia>> {
    return this.coreService.updateMembership(user, String(id), payload);
  }
}
