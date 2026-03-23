import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/auth/auth.guard';
import { User } from '../../common/auth/user.decorator';
import type { SessionData } from '../../common/auth/session.types';
import { ApiResponse } from '../../common/http/api-response';
import { FinanceService } from './finance.service';
import { Fondo } from './entities/fondo.entity';
import { TipoContribucion } from './entities/tipo-contribucion.entity';
import { Contribucion } from './entities/contribucion.entity';
import { CreateFundDto } from './dto/create-fund.dto';
import { UpdateFundDto } from './dto/update-fund.dto';
import { CreateContributionTypeDto } from './dto/create-contribution-type.dto';
import { CreateContributionDto } from './dto/create-contribution.dto';

@Controller('finance')
@UseGuards(AuthGuard)
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get('funds')
  async listFunds(
    @User() user: SessionData,
  ): Promise<ApiResponse<Fondo[]>> {
    return this.financeService.listFunds(user);
  }

  @Post('funds')
  async createFund(
    @User() user: SessionData,
    @Body() payload: CreateFundDto,
  ): Promise<ApiResponse<Fondo>> {
    return this.financeService.createFund(user, payload);
  }

  @Put('funds/:id')
  async updateFund(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateFundDto,
  ): Promise<ApiResponse<Fondo>> {
    return this.financeService.updateFund(user, String(id), payload);
  }

  @Get('contribution-types')
  async listContributionTypes(
    @User() user: SessionData,
  ): Promise<ApiResponse<TipoContribucion[]>> {
    return this.financeService.listContributionTypes(user);
  }

  @Post('contribution-types')
  async createContributionType(
    @User() user: SessionData,
    @Body() payload: CreateContributionTypeDto,
  ): Promise<ApiResponse<TipoContribucion>> {
    return this.financeService.createContributionType(user, payload);
  }

  @Get('contributions')
  async listContributions(
    @User() user: SessionData,
  ): Promise<ApiResponse<Contribucion[]>> {
    return this.financeService.listContributions(user);
  }

  @Post('contributions')
  async createContribution(
    @User() user: SessionData,
    @Body() payload: CreateContributionDto,
  ): Promise<ApiResponse<Contribucion>> {
    return this.financeService.createContribution(user, payload);
  }
}
