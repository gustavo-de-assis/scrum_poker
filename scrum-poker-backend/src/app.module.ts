import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PokerModule } from './poker/poker.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PokerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
