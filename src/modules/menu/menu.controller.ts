import {
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/auth/auth.guard';
import { User } from '../../common/auth/user.decorator';
import type { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { MenuService } from './menu.service';
import { AppModulo } from './entities/app-modulo.entity';
import { AppActividad } from './entities/app-actividad.entity';

@Controller('menu')
@UseGuards(AuthGuard)
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Get('modules')
  async listModules(
    @User() user: SessionData,
  ): Promise<ApiResponse<AppModulo[]>> {
    return this.menuService.listModules(user);
  }

  @Get('activities')
  async listActivities(
    @User() user: SessionData,
    @Query('moduleCode') moduleCode?: string,
  ): Promise<ApiResponse<AppActividad[]>> {
    return this.menuService.listActivities(user, moduleCode);
  }
}
