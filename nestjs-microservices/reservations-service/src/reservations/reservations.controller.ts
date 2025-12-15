import { Controller, Get, Post, Body, Param, Logger, OnModuleInit, Headers } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation } from './entities/reservation.entity';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';

const RMQ_QUEUE = 'reservations_queue';

@Controller('reservations')
export class ReservationsController implements OnModuleInit {
  constructor(private readonly reservationsService: ReservationsService) {}

  private readonly logger = new Logger(ReservationsController.name);
  private client: ClientProxy;

  onModuleInit() {
    const rmqUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rmqUrl],
        queue: RMQ_QUEUE,
        queueOptions: { durable: true },
      },
    });
  }

  @Post()
  async create(
    @Body() createReservationDto: CreateReservationDto,
    @Headers('x-idempotency-key') idempotencyHeader?: string,
  ): Promise<Reservation> {
    // Prefer header `x-idempotency-key`, fall back to body property
    const idempotencyKey = idempotencyHeader || (createReservationDto as any).idempotencyKey;

    const reservation = await this.reservationsService.create(createReservationDto, idempotencyKey);

    const payload = {
      reservationId: reservation.id,
      spaceId: createReservationDto.spaceId,
      idempotencyKey,
    };

    try {
      await this.client.emit('reservation.created', payload).toPromise();
      this.logger.log(`Emitted reservation.created for ${reservation.id}`);
    } catch (err) {
      this.logger.error('Error emitting reservation.created', err as any);
    }

    return reservation;
  }

  // Accept create requests via RMQ (gateway sends create_reservation)
  @MessagePattern('create_reservation')
  async handleCreateReservation(payload: any): Promise<Reservation> {
    const { data, idempotencyKey } = payload || {};
    const createDto: CreateReservationDto = data;
    const reservation = await this.reservationsService.create(createDto, idempotencyKey);

    const msg = {
      reservationId: reservation.id,
      spaceId: reservation.spaceId,
      idempotencyKey,
    };

    try {
      await this.client.emit('reservation.created', msg).toPromise();
      this.logger.log(`Emitted reservation.created for ${reservation.id} (via RMQ handler)`);
    } catch (err) {
      this.logger.error('Error emitting reservation.created', err as any);
    }

    return reservation;
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Reservation> {
    return this.reservationsService.findOne(Number(id));
  }

  @Get()
  findAll(): Promise<Reservation[]> {
    return this.reservationsService.findAll();
  }
}