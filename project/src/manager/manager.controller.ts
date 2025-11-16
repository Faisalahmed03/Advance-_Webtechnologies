import {
  Controller,
  Post,
  Body,
  Put,
  Get,
  Param,
  UsePipes,
} from '@nestjs/common';
import { ManagerService } from './manager.service';
import { ManagerDto } from './manager.dto';
import { StatusPipe } from './status.pipe';

@Controller('manager')
export class ManagerController {
  constructor(private readonly service: ManagerService) {}

  // Create manager
  @Post('create')
  create(@Body() dto: ManagerDto) {
    return this.service.createManager(dto);
  }

  // Change status
  @Put(':id/:value')
  @UsePipes(StatusPipe)
  changeStatus(
    @Param('id') id: number,
    @Param('value') value: 'active' | 'inactive',
  ) {
    return this.service.changeStatus(id, value);
  }

  // Get inactive managers
  @Get('inactive')
  getInactive() {
    return this.service.getInactiveManagers();
  }

  // Get managers older than 40
  @Get('older40')
  getOlderThan40() {
    return this.service.getManagersOlderThan40();
  }

  // All managers
  @Get('all')
  getAll() {
    return this.service.getAllManagers();
  }
}
