import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config'; // Make sure @nestjs/config is installed
import { MailerModule } from '@nestjs-modules/mailer';
import { JwtModule } from '@nestjs/jwt';

// Entities
import { ManagerEntity } from './manager.entity';
import { ManagerProfile } from './profile.entity';
import { RequestEntity } from './request.entity';

// Controller & Service
import { ManagerService } from './manager.service';
import { ManagerController } from './manager.controller';

@Module({
  imports: [
    // 1. Initialize ConfigModule to read .env files
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Restore the database entities
    TypeOrmModule.forFeature([
      ManagerEntity,
      ManagerProfile,
      RequestEntity
    ]),

    JwtModule.register({
      secret: 'SECRET123',
      signOptions: { expiresIn: '1d' },
    }),

    // 3. Configure Mailer using forRootAsync to access environment variables
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        transport: {
          host: 'smtp.gmail.com',
          port: 587,
          secure: false,
          auth: {
            // These will now read correctly from your .env file
            user: configService.get<string>('MAIL_USER'),
            pass: configService.get<string>('MAIL_PASSWORD'),
          },
        },
      }),
    }),
  ],

  controllers: [ManagerController],
  providers: [ManagerService],
  exports: [TypeOrmModule],
})
export class ManagerModule {}