import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EntityNotFoundError } from '../../common/http/api-error';
import { Grupo } from './entities/grupo.entity';
import { GrupoMiembro } from './entities/grupo-miembro.entity';
import { AddGroupMemberDto } from './dto/add-group-member.dto';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Grupo)
    private readonly grupoRepo: Repository<Grupo>,
    @InjectRepository(GrupoMiembro)
    private readonly grupoMiembroRepo: Repository<GrupoMiembro>,
  ) {}

  async listGroups(session: SessionData): Promise<ApiResponse<Grupo[]>> {
    const data = await this.grupoRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { nombre: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Groups retrieved successfully',
      status: 200,
    };
  }

  async getGroup(
    session: SessionData,
    idGrupo: string,
  ): Promise<ApiResponse<Grupo>> {
    const grupo = await this.grupoRepo.findOne({
      where: { idOrganizacion: session.businessId, idGrupo },
    });

    if (!grupo) {
      throw new EntityNotFoundError('Grupo');
    }

    return {
      error: false,
      data: grupo,
      message: 'Group retrieved successfully',
      status: 200,
    };
  }

  async createGroup(
    session: SessionData,
    payload: CreateGroupDto,
  ): Promise<ApiResponse<Grupo>> {
    const grupo = this.grupoRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
      tipoGrupo: payload.tipoGrupo ?? 'general',
    });

    const saved = await this.grupoRepo.save(grupo);

    return {
      error: false,
      data: saved,
      message: 'Group created successfully',
      status: 201,
    };
  }

  async updateGroup(
    session: SessionData,
    idGrupo: string,
    payload: UpdateGroupDto,
  ): Promise<ApiResponse<Grupo>> {
    const existing = await this.grupoRepo.findOne({
      where: { idOrganizacion: session.businessId, idGrupo },
    });

    if (!existing) {
      throw new EntityNotFoundError('Grupo');
    }

    const updated = await this.grupoRepo.save({
      ...existing,
      ...payload,
    });

    return {
      error: false,
      data: updated,
      message: 'Group updated successfully',
      status: 200,
    };
  }

  async listGroupMembers(
    session: SessionData,
    idGrupo: string,
  ): Promise<ApiResponse<GrupoMiembro[]>> {
    const data = await this.grupoMiembroRepo.find({
      where: { idOrganizacion: session.businessId, idGrupo },
      order: { fechaDesde: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Group members retrieved successfully',
      status: 200,
    };
  }

  async addGroupMember(
    session: SessionData,
    idGrupo: string,
    payload: AddGroupMemberDto,
  ): Promise<ApiResponse<GrupoMiembro>> {
    const grupo = await this.grupoRepo.findOne({
      where: { idOrganizacion: session.businessId, idGrupo },
    });

    if (!grupo) {
      throw new EntityNotFoundError('Grupo');
    }

    const member = this.grupoMiembroRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
      idGrupo,
    });

    const saved = await this.grupoMiembroRepo.save(member);

    return {
      error: false,
      data: saved,
      message: 'Group member added successfully',
      status: 201,
    };
  }
}

