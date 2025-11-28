import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { MailerService } from '@nestjs-modules/mailer';

// Entities
import { ManagerEntity } from './manager.entity';
import { ManagerProfile } from './profile.entity';
import { RequestEntity } from './request.entity'; // <--- FIXED: Added Import

// DTOs
import { ManagerDto } from './manager.dto';

@Injectable()
export class ManagerService {
  constructor(
    @InjectRepository(ManagerEntity)
    private repo: Repository<ManagerEntity>,

    @InjectRepository(ManagerProfile)
    private profileRepo: Repository<ManagerProfile>,

    // FIXED: Injected Request Repository
    @InjectRepository(RequestEntity)
    private requestRepo: Repository<RequestEntity>,

    private jwt: JwtService,
    private mailer: MailerService,
  ) {}

  // 1. CREATE Manager
  async createManager(dto: ManagerDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const manager = this.repo.create({
      ...dto,
      password: hashedPassword,
    });

    await this.repo.save(manager);

    // Send email
    await this.mailer.sendMail({
      to: dto.email,
      subject: 'Manager Account Created',
      text: `Welcome ${dto.fullName}. Your manager account has been created.`,
    });

    return { message: 'Manager created successfully', manager };
  }

  // 2. LOGIN
  async login(username: string, password: string) {
    const manager = await this.repo.findOne({ where: { username } });
    if (!manager) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(password, manager.password);
    if (!match) throw new UnauthorizedException('Wrong password');

    const token = this.jwt.sign({ id: manager.id, role: 'manager' });

    return { message: 'Login successful', token };
  }

  // 3. Update Phone (PUT)
  async updatePhone(id: number, phone: number) {
    const manager = await this.repo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');

    manager.phone = phone;
    return this.repo.save(manager);
  }

  // 4. Update Email (PATCH) - FIXED: Added this function
  async updateEmail(id: number, email: string) {
    const manager = await this.repo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');

    manager.email = email;
    return this.repo.save(manager);
  }

  // 5. Create Profile (One-to-One)
  async createProfile(id: number, department: string, experience: number) {
    const manager = await this.repo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');

    const profile = this.profileRepo.create({ department, experience });
    manager.profile = profile;

    await this.repo.save(manager);
    return { message: 'Profile created', profile };
  }

  // 6. Create Request (One-to-Many) - FIXED: Added this function
  async createRequest(id: number, deviceName: string, requestType: string) {
    const manager = await this.repo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');

    const request = this.requestRepo.create({
      deviceName,
      requestType,
      status: 'pending',
      manager: manager, // Link to the manager
    });

    return this.requestRepo.save(request);
  }

  // 7. GET All
  async getAll() {
    return this.repo.find({ relations: ['profile', 'requests'] });
  }

  // 8. DELETE
  async removeManager(id: number) {
    const manager = await this.repo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');
    return this.repo.remove(manager);
  }
}