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
import { AccessoriesService } from './accessories.service';
import { Accessory } from './entities/accessory.entity';
import { CreateAccessoryDto } from './dto/create-accessory.dto';
import { UpdateAccessoryDto } from './dto/update-accessory.dto';

@Controller('accessories')
@UseGuards(AuthGuard)
export class AccessoriesController {
  constructor(private readonly accessoriesService: AccessoriesService) {}

  @Get()
  async listAccessories(
    @User() user: SessionData,
  ): Promise<ApiResponse<Accessory[]>> {
    return this.accessoriesService.listAccessories(user);
  }

  @Get(':id')
  async getAccessory(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<Accessory>> {
    return this.accessoriesService.getAccessory(user, String(id));
  }

  @Post()
  async createAccessory(
    @User() user: SessionData,
    @Body() payload: CreateAccessoryDto,
  ): Promise<ApiResponse<Accessory>> {
    return this.accessoriesService.createAccessory(user, payload);
  }

  @Put(':id')
  async updateAccessory(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateAccessoryDto,
  ): Promise<ApiResponse<Accessory>> {
    return this.accessoriesService.updateAccessory(user, String(id), payload);
  }
}
