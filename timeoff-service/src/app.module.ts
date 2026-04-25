import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalancesModule } from './balances/balances.module';
import { HttpModule } from '@nestjs/axios';
import { TimeoffModule } from './timeoff/timeoff.module';
import { SyncModule } from './sync/sync/sync.module';

@Module({
  imports: [
    HttpModule,
    TimeoffModule,
    SyncModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: 'SPGSQLw@2002',
      database: 'timeoff_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    BalancesModule,
  ],
})
export class AppModule {}
