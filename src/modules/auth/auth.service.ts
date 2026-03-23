import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { generateToken } from '../../common/auth/jwt.util';
import { ApiResponse } from '../../common/http/api-response';
import {
  AuthorizationError,
  InvalidCredentialsError,
} from '../../common/http/api-error';
import { AuthUsuario } from './entities/auth-usuario.entity';
import { AuthUsuarioOrg } from './entities/auth-usuario-org.entity';
import { Organizacion } from '../core/entities/organizacion.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(AuthUsuario)
    private readonly usuariosRepo: Repository<AuthUsuario>,
    @InjectRepository(AuthUsuarioOrg)
    private readonly usuarioOrgRepo: Repository<AuthUsuarioOrg>,
    @InjectRepository(Organizacion)
    private readonly organizacionRepo: Repository<Organizacion>,
  ) {}

  async login(payload: LoginDto): Promise<ApiResponse<{ token: string }>> {
    const { username, organizationId } = payload;

    if (!username || !organizationId) {
      throw new InvalidCredentialsError();
    }

    const usuario = await this.usuariosRepo.findOne({
      where: { username, estado: 'A' },
    });

    if (!usuario) {
      throw new InvalidCredentialsError();
    }

    const organizacionId = String(organizationId);

    const usuarioOrg = await this.usuarioOrgRepo.findOne({
      where: {
        idOrganizacion: organizacionId,
        idUsuario: usuario.idUsuario,
        estado: 'A',
      },
    });

    if (!usuarioOrg) {
      throw new AuthorizationError(
        'User is not active in this organization',
        'USER_NOT_IN_ORGANIZATION',
      );
    }

    const organizacion = await this.organizacionRepo.findOne({
      where: { idOrganizacion: organizacionId, estado: 'A' },
    });

    if (!organizacion) {
      throw new AuthorizationError(
        'Organization is not active',
        'ORGANIZATION_INACTIVE',
      );
    }

    const session = {
      username: usuario.username,
      businessId: organizacion.idOrganizacion,
      costCenterId: 'DEFAULT', // se ajustará cuando existan centros de costo
      userId: usuario.idUsuario,
      name: usuario.email ?? usuario.username,
    };

    const token = generateToken(session);

    return {
      error: false,
      message: 'Login successful',
      data: { token },
      status: 200,
    };
  }
}

