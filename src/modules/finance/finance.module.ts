import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinanceController } from './finance.controller';
import { FinanceService } from './finance.service';
import { Fondo } from './entities/fondo.entity';
import { TipoContribucion } from './entities/tipo-contribucion.entity';
import { Contribucion } from './entities/contribucion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Fondo, TipoContribucion, Contribucion])],
  controllers: [FinanceController],
  providers: [FinanceService],
  exports: [FinanceService],
})
export class FinanceModule {}

