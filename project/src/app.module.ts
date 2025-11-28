import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ManagerModule } from './manager/maneger.module'; // fix the typo

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'rmsdb',
      autoLoadEntities: true,
      synchronize: true, // only for dev
    }),
    ManagerModule, // this already includes controller/service
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
