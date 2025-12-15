import { Module } from '@nestjs/common';
import { ReservationsController } from './reservations.controller';
import { ReservationsService } from './reservations.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './entities/reservation.entity';
import { IdempotencyKey } from './entities/idempotency.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reservation, IdempotencyKey])],
  controllers: [ReservationsController],
  providers: [ReservationsService],
})
export class ReservationsModule {}