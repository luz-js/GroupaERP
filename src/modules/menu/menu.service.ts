import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { AppActividad } from './entities/app-actividad.entity';
import { AppModulo } from './entities/app-modulo.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(AppModulo)
    private readonly moduloRepo: Repository<AppModulo>,
    @InjectRepository(AppActividad)
    private readonly actividadRepo: Repository<AppActividad>,
  ) {}

  async listModules(
    session: SessionData,
  ): Promise<ApiResponse<AppModulo[]>> {
    const data = await this.moduloRepo.find({
      where: { idOrganizacion: session.businessId, estado: 'A' },
      order: { orden: 'ASC', nombre: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Modules retrieved successfully',
      status: 200,
    };
  }

  async listActivities(
    session: SessionData,
    moduleCode?: string,
  ): Promise<ApiResponse<AppActividad[]>> {
    const qb = this.actividadRepo
      .createQueryBuilder('a')
      .where('a.idOrganizacion = :orgId', {
        orgId: session.businessId,
      })
      .andWhere('a.estado = :estado', { estado: 'A' })
      .andWhere('a.noDesplegableMenu = :noMenu', { noMenu: false });

    if (moduleCode) {
      qb.innerJoin(AppModulo, 'm', 'm.idOrganizacion = a.idOrganizacion AND m.idModulo = a.idModulo')
        .andWhere('m.codigo = :moduleCode', { moduleCode });
    }

    const data = await qb
      .orderBy('a.idModulo', 'ASC')
      .addOrderBy('a.idActividadPadre', 'ASC', 'NULLS FIRST')
      .addOrderBy('a.orden', 'ASC')
      .addOrderBy('a.label', 'ASC')
      .getMany();

    return {
      error: false,
      data,
      message: 'Activities retrieved successfully',
      status: 200,
    };
  }
}

