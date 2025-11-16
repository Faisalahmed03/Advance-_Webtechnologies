import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ManagerEntity } from './manager.entity';
import { ManagerDto } from './manager.dto';

@Injectable()
export class ManagerService {
  constructor(
    @InjectRepository(ManagerEntity)
    private readonly repo: Repository<ManagerEntity>,
  ) {}

  // Create manager
  async createManager(dto: ManagerDto) {
    const data = this.repo.create(dto);
    return await this.repo.save(data);
  }

  // Change status 
  async changeStatus(id: number, status: 'active' | 'inactive') {
    const manager = await this.repo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');

    manager.status = status;
    return this.repo.save(manager);
  }

  // Get inactive managers
  async getInactiveManagers() {
    return this.repo.find({ where: { status: 'inactive' } });
  }

  // Get managers older than 40
  async getManagersOlderThan40() {
    return this.repo
      .createQueryBuilder('m')
      .where('m.age > :age', { age: 40 })
      .getMany();
  }

  // Get all managers (normal)
  async getAllManagers() {
    return this.repo.find();
  }
}
