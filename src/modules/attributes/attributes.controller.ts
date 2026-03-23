import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/auth/auth.guard';
import { User } from '../../common/auth/user.decorator';
import type { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { AttributesService } from './attributes.service';
import { AtributoDef } from './entities/atributo-def.entity';
import { AtributoValor } from './entities/atributo-valor.entity';
import { CreateAttributeDefinitionDto } from './dto/create-attribute-definition.dto';
import { CreateAttributeValueDto } from './dto/create-attribute-value.dto';

@Controller('attributes')
@UseGuards(AuthGuard)
export class AttributesController {
  constructor(private readonly attributesService: AttributesService) {}

  @Get('definitions')
  async listDefinitions(
    @User() user: SessionData,
    @Query('entity') entity?: string,
  ): Promise<ApiResponse<AtributoDef[]>> {
    return this.attributesService.listDefinitions(user, entity);
  }

  @Post('definitions')
  async createDefinition(
    @User() user: SessionData,
    @Body() payload: CreateAttributeDefinitionDto,
  ): Promise<ApiResponse<AtributoDef>> {
    return this.attributesService.createDefinition(user, payload);
  }

  @Get('values/:entity/:targetId')
  async listValuesForTarget(
    @User() user: SessionData,
    @Param('entity') entity: string,
    @Param('targetId') targetId: string,
  ): Promise<ApiResponse<AtributoValor[]>> {
    return this.attributesService.listValuesForTarget(user, entity, targetId);
  }

  @Post('values')
  async upsertValue(
    @User() user: SessionData,
    @Body() payload: CreateAttributeValueDto,
  ): Promise<ApiResponse<AtributoValor>> {
    return this.attributesService.upsertValue(user, payload);
  }
}
