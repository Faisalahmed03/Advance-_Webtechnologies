
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ResourcesController } from './resources/resources.controller';
import { ResourcesService } from './resources/resources.service';
import { ManagerController } from './manager/manager.controller';
import { ManagerService } from './manager/manager.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManagerModule }  from './manager/maneger.module';
@Module({
  imports: [TypeOrmModule.forRoot(
 { type: 'postgres',
 host: 'localhost',
 port: 5432,
 username: 'postgres',
 password: 'root',
 database: 'resourcedb',//Change to your database name
 autoLoadEntities: true,
 synchronize: true,
 } ),
 ManagerModule,
],
  controllers: [AppController,ResourcesController, ManagerController],
  providers: [AppService,ResourcesService,ManagerService],
})
export class AppModule {}
