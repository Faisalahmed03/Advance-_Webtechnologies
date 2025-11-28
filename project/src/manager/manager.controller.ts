import {
  Controller,
  Post,
  Put,
  Patch, // <--- FIXED: Added Patch Import
  Get,
  Delete,
  Param,
  Body,
  UseGuards,
  UsePipes,
  InternalServerErrorException,
} from '@nestjs/common';

import { ManagerService } from './manager.service';
import { ManagerDto, UpdatePhoneDto } from './manager.dto';
import { PhonePipe } from './status.pipe';
import { JwtAuthGuard } from './jwt.guard';

@Controller('manager')
export class ManagerController {
  constructor(private readonly service: ManagerService) {}

  @Post('create')
  async create(@Body() dto: ManagerDto) {
    try {
      return await this.service.createManager(dto);
    } catch (error) {
      console.error('Error creating manager:', error);
      throw new InternalServerErrorException(error.message);
    }
  }

  @Post('login')
  login(@Body() body: any) {
    return this.service.login(body.username, body.password);
  }

  @UseGuards(JwtAuthGuard)
  @Put('phone/:id')
  @UsePipes(PhonePipe)
  updatePhone(@Param('id') id: number, @Body() updateDto: UpdatePhoneDto) {
    return this.service.updatePhone(id, updateDto.phone);
  }

  // NEW: Patch Route (Requirement: PATCH Method)
  @UseGuards(JwtAuthGuard)
  @Patch('email/:id')
  updateEmail(@Param('id') id: number, @Body('email') email: string) {
    return this.service.updateEmail(id, email);
  }

  @UseGuards(JwtAuthGuard)
  @Post('profile/:id')
  createProfile(
    @Param('id') id: number,
    @Body() body: { department: string; experience: number },
  ) {
    return this.service.createProfile(id, body.department, body.experience);
  }

  // NEW: Create Request (Requirement: One-to-Many Route)
  @UseGuards(JwtAuthGuard)
  @Post('request/:id')
  createRequest(
    @Param('id') id: number,
    @Body() body: { deviceName: string; requestType: string },
  ) {
    return this.service.createRequest(id, body.deviceName, body.requestType);
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  getAll() {
    return this.service.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.removeManager(id);
  }
}