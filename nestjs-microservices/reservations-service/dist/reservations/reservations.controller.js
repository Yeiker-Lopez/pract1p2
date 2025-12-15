"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ReservationsController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const reservations_service_1 = require("./reservations.service");
const create_reservation_dto_1 = require("./dto/create-reservation.dto");
const microservices_2 = require("@nestjs/microservices");
const RMQ_QUEUE = 'reservations_queue';
let ReservationsController = ReservationsController_1 = class ReservationsController {
    constructor(reservationsService) {
        this.reservationsService = reservationsService;
        this.logger = new common_1.Logger(ReservationsController_1.name);
    }
    onModuleInit() {
        const rmqUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
        this.client = microservices_2.ClientProxyFactory.create({
            transport: microservices_2.Transport.RMQ,
            options: {
                urls: [rmqUrl],
                queue: RMQ_QUEUE,
                queueOptions: { durable: true },
            },
        });
    }
    async create(createReservationDto, idempotencyHeader) {
        // Prefer header `x-idempotency-key`, fall back to body property
        const idempotencyKey = idempotencyHeader || createReservationDto.idempotencyKey;
        const reservation = await this.reservationsService.create(createReservationDto, idempotencyKey);
        const payload = {
            reservationId: reservation.id,
            spaceId: createReservationDto.spaceId,
            idempotencyKey,
        };
        try {
            await this.client.emit('reservation.created', payload).toPromise();
            this.logger.log(`Emitted reservation.created for ${reservation.id}`);
        }
        catch (err) {
            this.logger.error('Error emitting reservation.created', err);
        }
        return reservation;
    }
    // Accept create requests via RMQ (gateway sends create_reservation)
    async handleCreateReservation(payload) {
        const { data, idempotencyKey } = payload || {};
        const createDto = data;
        const reservation = await this.reservationsService.create(createDto, idempotencyKey);
        const msg = {
            reservationId: reservation.id,
            spaceId: reservation.spaceId,
            idempotencyKey,
        };
        try {
            await this.client.emit('reservation.created', msg).toPromise();
            this.logger.log(`Emitted reservation.created for ${reservation.id} (via RMQ handler)`);
        }
        catch (err) {
            this.logger.error('Error emitting reservation.created', err);
        }
        return reservation;
    }
    findOne(id) {
        return this.reservationsService.findOne(Number(id));
    }
    findAll() {
        return this.reservationsService.findAll();
    }
};
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Headers)('x-idempotency-key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_reservation_dto_1.CreateReservationDto, String]),
    __metadata("design:returntype", Promise)
], ReservationsController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)('create_reservation'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ReservationsController.prototype, "handleCreateReservation", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ReservationsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReservationsController.prototype, "findAll", null);
ReservationsController = ReservationsController_1 = __decorate([
    (0, common_1.Controller)('reservations'),
    __metadata("design:paramtypes", [reservations_service_1.ReservationsService])
], ReservationsController);
exports.ReservationsController = ReservationsController;
