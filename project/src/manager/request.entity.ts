import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { ManagerEntity } from './manager.entity';

@Entity('manager_requests')
export class RequestEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  deviceName: string;

  @Column()
  requestType: string;

  @Column()
  status: string;

  @ManyToOne(() => ManagerEntity, (manager) => manager.requests, {
    onDelete: 'CASCADE',
  })
  manager: ManagerEntity;
}
