import { Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';

@Injectable()
export class ReservationsClient implements OnModuleInit {
  private client!: ClientProxy;

  onModuleInit() {
    const rmqUrl = process.env.RABBITMQ_URL || 'amqp://rabbitmq:5672';
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rmqUrl],
        queue: 'gateway_to_reservations_queue',
        queueOptions: { durable: true },
      },
    });
  }

  async createReservation(data: any, idempotencyKey?: string): Promise<any> {
    const payload = { data, idempotencyKey };
    return this.client.send('create_reservation', payload).toPromise();
  }

  async getReservation(id: string): Promise<any> {
    return this.client.send('get_reservation', { id }).toPromise();
  }

  async getAllReservations(): Promise<any[]> {
    return this.client.send('get_all_reservations', {}).toPromise();
  }

  async updateReservation(id: string, data: any): Promise<any> {
    return this.client.send('update_reservation', { id, data }).toPromise();
  }

  async deleteReservation(id: string): Promise<any> {
    return this.client.send('delete_reservation', { id }).toPromise();
  }
}