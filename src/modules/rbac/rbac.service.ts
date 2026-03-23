import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { AuthPermiso } from './entities/auth-permiso.entity';
import { AuthRolPermiso } from './entities/auth-rol-permiso.entity';
import { AuthRolSistema } from './entities/auth-rol-sistema.entity';
import { AuthUsuarioRol } from './entities/auth-usuario-rol.entity';

@Injectable()
export class RbacService {
  constructor(
    @InjectRepository(AuthRolSistema)
    private readonly rolRepo: Repository<AuthRolSistema>,
    @InjectRepository(AuthPermiso)
    private readonly permisoRepo: Repository<AuthPermiso>,
    @InjectRepository(AuthRolPermiso)
    private readonly rolPermisoRepo: Repository<AuthRolPermiso>,
    @InjectRepository(AuthUsuarioRol)
    private readonly usuarioRolRepo: Repository<AuthUsuarioRol>,
  ) {}

  async listRoles(session: SessionData): Promise<ApiResponse<AuthRolSistema[]>> {
    const data = await this.rolRepo.find({
      where: { idOrganizacion: session.businessId },
      order: { codigo: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Roles retrieved successfully',
      status: 200,
    };
  }

  async listPermissions(): Promise<ApiResponse<AuthPermiso[]>> {
    const data = await this.permisoRepo.find({
      order: { codigo: 'ASC' },
    });

    return {
      error: false,
      data,
      message: 'Permissions retrieved successfully',
      status: 200,
    };
  }

  async getPermissionsForUser(
    session: SessionData,
    userId: string,
  ): Promise<ApiResponse<string[]>> {
    const rows = await this.usuarioRolRepo
      .createQueryBuilder('ur')
      .innerJoin(
        AuthRolPermiso,
        'rp',
        'rp.idOrganizacion = ur.idOrganizacion AND rp.idRolSistema = ur.idRolSistema',
      )
      .innerJoin(AuthPermiso, 'p', 'p.idPermiso = rp.idPermiso')
      .where('ur.idOrganizacion = :orgId', { orgId: session.businessId })
      .andWhere('ur.idUsuario = :userId', { userId })
      .andWhere('ur.estado = :estado', { estado: 'A' })
      .andWhere('p.estado = :estado', { estado: 'A' })
      .select('DISTINCT p.codigo', 'codigo')
      .getRawMany<{ codigo: string }>();

    const data = rows.map((r) => r.codigo);

    return {
      error: false,
      data,
      message: 'User permissions retrieved successfully',
      status: 200,
    };
  }
}

