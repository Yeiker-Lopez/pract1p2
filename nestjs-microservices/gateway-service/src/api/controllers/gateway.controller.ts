import { Controller, Get, Post, Body, Param, Headers } from '@nestjs/common';
import { SpacesClient } from '../../clients/spaces.client';
import { ReservationsClient } from '../../clients/reservations.client';
import { CreateReservationDto } from '../dtos/create-reservation.dto';

@Controller('gateway')
export class GatewayController {
  constructor(
    private readonly spacesClient: SpacesClient,
    private readonly reservationsClient: ReservationsClient,
  ) {}

  @Get('spaces')
  async getSpaces() {
    return this.spacesClient.getAllSpaces();
  }

  @Post('reservations')
  async createReservation(
    @Body() createReservationDto: CreateReservationDto,
    @Headers('x-idempotency-key') idempotencyKey?: string,
  ) {
    return this.reservationsClient.createReservation(createReservationDto, idempotencyKey);
  }

  @Get('reservations/:id')
  async getReservation(@Param('id') id: string) {
    return this.reservationsClient.getReservation(id);
  }
}