import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organizacion } from '../core/entities/organizacion.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthUsuario } from './entities/auth-usuario.entity';
import { AuthUsuarioOrg } from './entities/auth-usuario-org.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AuthUsuario, AuthUsuarioOrg, Organizacion]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}

