import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttributesController } from './attributes.controller';
import { AttributesService } from './attributes.service';
import { AtributoDef } from './entities/atributo-def.entity';
import { AtributoValor } from './entities/atributo-valor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AtributoDef, AtributoValor])],
  controllers: [AttributesController],
  providers: [AttributesService],
  exports: [AttributesService],
})
export class AttributesModule {}

