"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsClient = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
let ReservationsClient = class ReservationsClient {
    onModuleInit() {
        const rmqUrl = process.env.RABBITMQ_URL || 'amqp://rabbitmq:5672';
        this.client = microservices_1.ClientProxyFactory.create({
            transport: microservices_1.Transport.RMQ,
            options: {
                urls: [rmqUrl],
                queue: 'gateway_to_reservations_queue',
                queueOptions: { durable: true },
            },
        });
    }
    async createReservation(data, idempotencyKey) {
        const payload = { data, idempotencyKey };
        return this.client.send('create_reservation', payload).toPromise();
    }
    async getReservation(id) {
        return this.client.send('get_reservation', { id }).toPromise();
    }
    async getAllReservations() {
        return this.client.send('get_all_reservations', {}).toPromise();
    }
    async updateReservation(id, data) {
        return this.client.send('update_reservation', { id, data }).toPromise();
    }
    async deleteReservation(id) {
        return this.client.send('delete_reservation', { id }).toPromise();
    }
};
ReservationsClient = __decorate([
    (0, common_1.Injectable)()
], ReservationsClient);
exports.ReservationsClient = ReservationsClient;
