import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { EntityNotFoundError } from '../../common/http/api-error';
import { Accessory } from './entities/accessory.entity';
import { CreateAccessoryDto } from './dto/create-accessory.dto';
import { UpdateAccessoryDto } from './dto/update-accessory.dto';

@Injectable()
export class AccessoriesService {
  constructor(
    @InjectRepository(Accessory)
    private readonly accessoryRepo: Repository<Accessory>,
  ) {}

  async listAccessories(
    session: SessionData,
  ): Promise<ApiResponse<Accessory[]>> {
    const data = await this.accessoryRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { nombre: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Accessories retrieved successfully',
      status: 200,
    };
  }

  async getAccessory(
    session: SessionData,
    idAccessory: string,
  ): Promise<ApiResponse<Accessory>> {
    const acc = await this.accessoryRepo.findOne({
      where: { idOrganizacion: session.businessId, idAccessory },
    });

    if (!acc) {
      throw new EntityNotFoundError('Accessory');
    }

    return {
      error: false,
      data: acc,
      message: 'Accessory retrieved successfully',
      status: 200,
    };
  }

  async createAccessory(
    session: SessionData,
    payload: CreateAccessoryDto,
  ): Promise<ApiResponse<Accessory>> {
    const entity = this.accessoryRepo.create({
      ...payload,
      idOrganizacion: session.businessId,
    });

    const saved = await this.accessoryRepo.save(entity);

    return {
      error: false,
      data: saved,
      message: 'Accessory created successfully',
      status: 201,
    };
  }

  async updateAccessory(
    session: SessionData,
    idAccessory: string,
    payload: UpdateAccessoryDto,
  ): Promise<ApiResponse<Accessory>> {
    const existing = await this.accessoryRepo.findOne({
      where: { idOrganizacion: session.businessId, idAccessory },
    });

    if (!existing) {
      throw new EntityNotFoundError('Accessory');
    }

    const updated = await this.accessoryRepo.save({
      ...existing,
      ...payload,
    });

    return {
      error: false,
      data: updated,
      message: 'Accessory updated successfully',
      status: 200,
    };
  }
}

