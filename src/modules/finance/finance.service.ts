import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EntityNotFoundError } from '../../common/http/api-error';
import { Contribucion } from './entities/contribucion.entity';
import { Fondo } from './entities/fondo.entity';
import { TipoContribucion } from './entities/tipo-contribucion.entity';
import { CreateFundDto } from './dto/create-fund.dto';
import { UpdateFundDto } from './dto/update-fund.dto';
import { CreateContributionTypeDto } from './dto/create-contribution-type.dto';
import { CreateContributionDto } from './dto/create-contribution.dto';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(Fondo)
    private readonly fondoRepo: Repository<Fondo>,
    @InjectRepository(TipoContribucion)
    private readonly tipoContribucionRepo: Repository<TipoContribucion>,
    @InjectRepository(Contribucion)
    private readonly contribucionRepo: Repository<Contribucion>,
  ) {}

  async listFunds(session: SessionData): Promise<ApiResponse<Fondo[]>> {
    const data = await this.fondoRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { nombre: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Funds retrieved successfully',
      status: 200,
    };
  }

  async createFund(
    session: SessionData,
    payload: CreateFundDto,
  ): Promise<ApiResponse<Fondo>> {
    const fondo = this.fondoRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
    });

    const saved = await this.fondoRepo.save(fondo);

    return {
      error: false,
      data: saved,
      message: 'Fund created successfully',
      status: 201,
    };
  }

  async updateFund(
    session: SessionData,
    idFondo: string,
    payload: UpdateFundDto,
  ): Promise<ApiResponse<Fondo>> {
    const existing = await this.fondoRepo.findOne({
      where: { idOrganizacion: session.businessId, idFondo },
    });

    if (!existing) {
      throw new EntityNotFoundError('Fondo');
    }

    const updated = await this.fondoRepo.save({
      ...existing,
      ...payload,
    });

    return {
      error: false,
      data: updated,
      message: 'Fund updated successfully',
      status: 200,
    };
  }

  async listContributionTypes(
    session: SessionData,
  ): Promise<ApiResponse<TipoContribucion[]>> {
    const data = await this.tipoContribucionRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { nombre: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Contribution types retrieved successfully',
      status: 200,
    };
  }

  async createContributionType(
    session: SessionData,
    payload: CreateContributionTypeDto,
  ): Promise<ApiResponse<TipoContribucion>> {
    const tipo = this.tipoContribucionRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
    });

    const saved = await this.tipoContribucionRepo.save(tipo);

    return {
      error: false,
      data: saved,
      message: 'Contribution type created successfully',
      status: 201,
    };
  }

  async listContributions(
    session: SessionData,
  ): Promise<ApiResponse<Contribucion[]>> {
    const data = await this.contribucionRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { fecha: 'DESC' },
    });

    return {
      error: false,
      data,
      message: 'Contributions retrieved successfully',
      status: 200,
    };
  }

  async createContribution(
    session: SessionData,
    payload: CreateContributionDto,
  ): Promise<ApiResponse<Contribucion>> {
    const contribucion = this.contribucionRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
      moneda: payload.moneda ?? 'DOP',
    });

    const saved = await this.contribucionRepo.save(contribucion);

    return {
      error: false,
      data: saved,
      message: 'Contribution created successfully',
      status: 201,
    };
  }
}

