import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EntityNotFoundError } from '../../common/http/api-error';
import { Membresia } from './entities/membresia.entity';
import { Organizacion } from './entities/organizacion.entity';
import { Persona } from './entities/persona.entity';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { UpdateMembershipDto } from './dto/update-membership.dto';

@Injectable()
export class CoreService {
  constructor(
    @InjectRepository(Organizacion)
    private readonly organizacionRepo: Repository<Organizacion>,
    @InjectRepository(Persona)
    private readonly personaRepo: Repository<Persona>,
    @InjectRepository(Membresia)
    private readonly membresiaRepo: Repository<Membresia>,
  ) {}

  async listOrganizations(): Promise<ApiResponse<Organizacion[]>> {
    const data = await this.organizacionRepo.find({
      where: { estado: 'A' },
      order: { nombre: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Organizations retrieved successfully',
      status: 200,
    };
  }

  async listPersons(session: SessionData): Promise<ApiResponse<Persona[]>> {
    const data = await this.personaRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { apellidos: 'ASC', nombres: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Persons retrieved successfully',
      status: 200,
    };
  }

  async getPerson(
    session: SessionData,
    idPersona: string,
  ): Promise<ApiResponse<Persona>> {
    const persona = await this.personaRepo.findOne({
      where: {
        idOrganizacion: session.businessId,
        idPersona,
      },
    });

    if (!persona) {
      throw new EntityNotFoundError('Persona');
    }

    return {
      error: false,
      data: persona,
      message: 'Person retrieved successfully',
      status: 200,
    };
  }

  async createPerson(
    session: SessionData,
    payload: CreatePersonDto,
  ): Promise<ApiResponse<Persona>> {
    const persona = this.personaRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
    });

    const saved = await this.personaRepo.save(persona);

    return {
      error: false,
      data: saved,
      message: 'Person created successfully',
      status: 201,
    };
  }

  async updatePerson(
    session: SessionData,
    idPersona: string,
    payload: UpdatePersonDto,
  ): Promise<ApiResponse<Persona>> {
    const existing = await this.personaRepo.findOne({
      where: {
        idOrganizacion: session.businessId,
        idPersona,
      },
    });

    if (!existing) {
      throw new EntityNotFoundError('Persona');
    }

    const updated = await this.personaRepo.save({
      ...existing,
      ...payload,
    });

    return {
      error: false,
      data: updated,
      message: 'Person updated successfully',
      status: 200,
    };
  }

  async listMemberships(
    session: SessionData,
  ): Promise<ApiResponse<Membresia[]>> {
    const data = await this.membresiaRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { idMembresia: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Memberships retrieved successfully',
      status: 200,
    };
  }

  async getMembership(
    session: SessionData,
    idMembresia: string,
  ): Promise<ApiResponse<Membresia>> {
    const membership = await this.membresiaRepo.findOne({
      where: {
        idOrganizacion: session.businessId,
        idMembresia,
      },
    });

    if (!membership) {
      throw new EntityNotFoundError('Membresia');
    }

    return {
      error: false,
      data: membership,
      message: 'Membership retrieved successfully',
      status: 200,
    };
  }

  async createMembership(
    session: SessionData,
    payload: CreateMembershipDto,
  ): Promise<ApiResponse<Membresia>> {
    const membership = this.membresiaRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
    });

    const saved = await this.membresiaRepo.save(membership);

    return {
      error: false,
      data: saved,
      message: 'Membership created successfully',
      status: 201,
    };
  }

  async updateMembership(
    session: SessionData,
    idMembresia: string,
    payload: UpdateMembershipDto,
  ): Promise<ApiResponse<Membresia>> {
    const existing = await this.membresiaRepo.findOne({
      where: {
        idOrganizacion: session.businessId,
        idMembresia,
      },
    });

    if (!existing) {
      throw new EntityNotFoundError('Membresia');
    }

    const updated = await this.membresiaRepo.save({
      ...existing,
      ...payload,
    });

    return {
      error: false,
      data: updated,
      message: 'Membership updated successfully',
      status: 200,
    };
  }
}

