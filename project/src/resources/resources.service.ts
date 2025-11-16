import { Injectable } from '@nestjs/common';
import { CreateResourceDto } from './resources.dto';

@Injectable()
export class ResourcesService {
  private resources = [];

  create(dto: CreateResourceDto) {
    const res = { id: Date.now(), status: 'available', ...dto };
    this.resources.push(res);
    return {  name: res.name };
  }

  findAll(type?: string) {
    if (type) return { data: this.resources.filter(r => r.type === type) };
    return { data: this.resources };
  }

  findOne(id: string) {
    return { data: this.resources.find(r => r.id === Number(id)) || null };
  }

  update(id: string, dto: any) {
    const i = this.resources.findIndex(r => r.id === Number(id));
    if (i === -1) return { message: 'Not found' };
    this.resources[i] = { ...this.resources[i], ...dto };
    return { message: 'Updated', data: this.resources[i] };
  }

  updateStatus(id: string, status: string) {
    const res = this.resources.find(r => r.id === Number(id));
    if (!res) return { message: 'Not found' };
    res.status = status;
    return { message: 'Status changed', data: res };
  }

  available() {
    return { data: this.resources.filter(r => r.status === 'available') };
  }

  count() {
    return { total: this.resources.length };
  }

  remove(id: string) {
    this.resources = this.resources.filter(r => r.id !== Number(id));
    return { message: 'Deleted' };
  }
}
