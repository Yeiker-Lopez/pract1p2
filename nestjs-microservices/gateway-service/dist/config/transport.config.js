"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transportConfig = void 0;
const rmqUrls = [process.env.RABBITMQ_URL || 'amqp://user:password@rabbitmq:5672'];
exports.transportConfig = {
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
