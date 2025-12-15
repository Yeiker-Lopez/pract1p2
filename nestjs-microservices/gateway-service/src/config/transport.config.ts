import { Transport } from '@nestjs/microservices';

const rmqUrls = [process.env.RABBITMQ_URL || 'amqp://user:password@rabbitmq:5672'];

export const transportConfig = {
  reservations: {
    urls: rmqUrls,
    queue: process.env.RABBITMQ_QUEUE_RESERVATIONS || 'reservations_queue',
    queueOptions: { durable: true },
  },
  spaces: {
    urls: rmqUrls,
    queue: process.env.RABBITMQ_QUEUE_SPACES || 'spaces_queue',
    queueOptions: { durable: true },
  },
};