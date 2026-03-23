import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, type FindOptionsWhere } from 'typeorm';
import type { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EntityNotFoundError } from '../../common/http/api-error';
import { AtributoDef } from './entities/atributo-def.entity';
import { AtributoValor } from './entities/atributo-valor.entity';
import { CreateAttributeDefinitionDto } from './dto/create-attribute-definition.dto';
import { CreateAttributeValueDto } from './dto/create-attribute-value.dto';

@Injectable()
export class AttributesService {
  constructor(
    @InjectRepository(AtributoDef)
    private readonly defRepo: Repository<AtributoDef>,
    @InjectRepository(AtributoValor)
    private readonly valorRepo: Repository<AtributoValor>,
  ) {}

  async listDefinitions(
    session: SessionData,
    entidadObjetivo?: string,
  ): Promise<ApiResponse<AtributoDef[]>> {
    const where: FindOptionsWhere<AtributoDef> = {
      idOrganizacion: session.businessId,
    };

    if (entidadObjetivo) {
      where.entidadObjetivo = entidadObjetivo;
    }

    const data = await this.defRepo.find({
      where,
      order: { entidadObjetivo: 'ASC', clave: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Attribute definitions retrieved successfully',
      status: 200,
    };
  }

  async createDefinition(
    session: SessionData,
    payload: CreateAttributeDefinitionDto,
  ): Promise<ApiResponse<AtributoDef>> {
    const def = this.defRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
      requerido: payload.requerido ?? false,
    });

    const saved = await this.defRepo.save(def);

    return {
      error: false,
      data: saved,
      message: 'Attribute definition created successfully',
      status: 201,
    };
  }

  async listValuesForTarget(
    session: SessionData,
    entidadObjetivo: string,
    idObjetivo: string,
  ): Promise<ApiResponse<AtributoValor[]>> {
    const data = await this.valorRepo.find({
      where: {
        idOrganizacion: session.businessId,
        entidadObjetivo,
        idObjetivo,
      },
    });

    return {
      error: false,
      data,
      message: 'Attribute values retrieved successfully',
      status: 200,
    };
  }

  async upsertValue(
    session: SessionData,
    payload: CreateAttributeValueDto,
  ): Promise<ApiResponse<AtributoValor>> {
    const def = await this.defRepo.findOne({
      where: {
        idOrganizacion: session.businessId,
        idAtributo: payload.idAtributo,
      },
    });

    if (!def) {
      throw new EntityNotFoundError('AtributoDef');
    }

    const existing = await this.valorRepo.findOne({
      where: {
        idOrganizacion: session.businessId,
        idAtributo: payload.idAtributo,
        idObjetivo: payload.idObjetivo,
      },
    });

    const base: Partial<AtributoValor> = {
      valorTexto: payload.valorTexto ?? null,
      valorNumero: payload.valorNumero ?? null,
      valorFecha: payload.valorFecha ? new Date(payload.valorFecha) : null,
      valorBoolean:
        payload.valorBoolean !== undefined ? payload.valorBoolean : null,
      valorJson:
        payload.valorJson !== undefined ? payload.valorJson : null,
    };

    const entity = existing
      ? {
          ...existing,
          ...base,
        }
      : this.valorRepo.create({
          idOrganizacion: session.businessId,
          idAtributo: payload.idAtributo,
          entidadObjetivo: payload.entidadObjetivo,
          idObjetivo: payload.idObjetivo,
          ...base,
        });

    const saved = await this.valorRepo.save(entity);

    return {
      error: false,
      data: saved,
      message: 'Attribute value saved successfully',
      status: 201,
    };
  }
}
