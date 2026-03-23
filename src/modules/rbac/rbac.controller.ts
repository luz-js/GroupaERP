import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/auth/auth.guard';
import { User } from '../../common/auth/user.decorator';
import type { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { RbacService } from './rbac.service';
import { AuthRolSistema } from './entities/auth-rol-sistema.entity';
import { AuthPermiso } from './entities/auth-permiso.entity';

@Controller('rbac')
@UseGuards(AuthGuard)
export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  @Get('roles')
  async listRoles(
    @User() user: SessionData,
  ): Promise<ApiResponse<AuthRolSistema[]>> {
    return this.rbacService.listRoles(user);
  }

  @Get('permissions')
  async listPermissions(): Promise<ApiResponse<AuthPermiso[]>> {
    return this.rbacService.listPermissions();
  }

  @Get('me/permissions')
  async getMyPermissions(
    @User() user: SessionData,
  ): Promise<ApiResponse<string[]>> {
    return this.rbacService.getPermissionsForUser(user, user.userId);
  }

  @Get('users/:id/permissions')
  async getUserPermissions(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<string[]>> {
    return this.rbacService.getPermissionsForUser(user, String(id));
  }
}
