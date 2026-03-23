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
import { GroupsService } from './groups.service';
import { Grupo } from './entities/grupo.entity';
import { GrupoMiembro } from './entities/grupo-miembro.entity';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { AddGroupMemberDto } from './dto/add-group-member.dto';

@Controller('groups')
@UseGuards(AuthGuard)
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Get()
  async listGroups(
    @User() user: SessionData,
  ): Promise<ApiResponse<Grupo[]>> {
    return this.groupsService.listGroups(user);
  }

  @Get(':id')
  async getGroup(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<Grupo>> {
    return this.groupsService.getGroup(user, String(id));
  }

  @Post()
  async createGroup(
    @User() user: SessionData,
    @Body() payload: CreateGroupDto,
  ): Promise<ApiResponse<Grupo>> {
    return this.groupsService.createGroup(user, payload);
  }

  @Put(':id')
  async updateGroup(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateGroupDto,
  ): Promise<ApiResponse<Grupo>> {
    return this.groupsService.updateGroup(user, String(id), payload);
  }

  @Get(':id/members')
  async listGroupMembers(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<GrupoMiembro[]>> {
    return this.groupsService.listGroupMembers(user, String(id));
  }

  @Post(':id/members')
  async addGroupMember(
    @User() user: SessionData,
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: AddGroupMemberDto,
  ): Promise<ApiResponse<GrupoMiembro>> {
    return this.groupsService.addGroupMember(user, String(id), payload);
  }
}
