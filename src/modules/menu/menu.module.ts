import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuController } from './menu.controller';
import { MenuService } from './menu.service';
import { AppActividad } from './entities/app-actividad.entity';
import { AppActividadParametro } from './entities/app-actividad-parametro.entity';
import { AppActividadUsuarioOverride } from './entities/app-actividad-usuario-override.entity';
import { AppModulo } from './entities/app-modulo.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AppModulo,
      AppActividad,
      AppActividadParametro,
      AppActividadUsuarioOverride,
    ]),
  ],
  controllers: [MenuController],
  providers: [MenuService],
  exports: [MenuService],
})
export class MenuModule {}

