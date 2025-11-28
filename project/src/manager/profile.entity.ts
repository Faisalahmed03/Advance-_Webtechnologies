import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { ManagerEntity } from './manager.entity';

@Entity('manager_profiles')
export class ManagerProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  address: string;

  @Column()
  gender: string;

  @Column()
  dob: string;

  @Column()
  department: string;

  @Column()
  experience: number;

  @OneToOne(() => ManagerEntity, (manager) => manager.profile)
  manager: ManagerEntity;
}
