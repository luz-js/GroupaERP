import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RbacController } from './rbac.controller';
import { RbacService } from './rbac.service';
import { AuthRolSistema } from './entities/auth-rol-sistema.entity';
import { AuthPermiso } from './entities/auth-permiso.entity';
import { AuthRolPermiso } from './entities/auth-rol-permiso.entity';
import { AuthUsuarioRol } from './entities/auth-usuario-rol.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AuthRolSistema,
      AuthPermiso,
      AuthRolPermiso,
      AuthUsuarioRol,
    ]),
  ],
  controllers: [RbacController],
  providers: [RbacService],
  exports: [RbacService],
})
export class RbacModule {}

