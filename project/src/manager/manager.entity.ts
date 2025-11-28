import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { ManagerProfile } from './profile.entity';
import { RequestEntity } from './request.entity';

@Entity('managers')
export class ManagerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

@Column({ type: 'varchar', nullable: true })
username: string;
  @Column()
  email: string;

  @Column({ type: 'bigint' })
  phone: number;

  @Column()
  age: number;

  @Column()
  gender: string;

  @Column()
  password: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToOne(() => ManagerProfile, (profile) => profile.manager, {
    cascade: true,
    eager: true,
  })
  @JoinColumn()
  profile: ManagerProfile;

  @OneToMany(() => RequestEntity, (request) => request.manager)
  requests: RequestEntity[];
}
