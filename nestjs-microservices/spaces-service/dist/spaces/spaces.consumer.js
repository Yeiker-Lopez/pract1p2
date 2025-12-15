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
var SpacesConsumer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpacesConsumer = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const spaces_service_1 = require("./spaces.service");
const idempotency_service_1 = require("../idempotency/idempotency.service");
let SpacesConsumer = SpacesConsumer_1 = class SpacesConsumer {
    constructor(spacesService, idempotency) {
        this.spacesService = spacesService;
        this.idempotency = idempotency;
        this.logger = new common_1.Logger(SpacesConsumer_1.name);
    }
    async handleReservation(data, context) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        const idempotencyKey = data?.idempotencyKey || data?.idempotency?.key;
        if (!idempotencyKey) {
            this.logger.warn('Incoming message without idempotency key — processing anyway');
        }
        const key = `processed:${idempotencyKey}`;
        try {
            if (idempotencyKey) {
                const set = await this.idempotency.markIfNotProcessed(key, 24 * 60 * 60);
                if (!set) {
                    this.logger.log(`Duplicate message detected (idempotency=${idempotencyKey}), acking`);
                    channel.ack(originalMsg);
                    return;
                }
            }
            // Business logic: apply reservation to space (decrement capacity, etc.)
            await this.spacesService.applyReservation(data);
            this.logger.log(`Processed reservation ${data?.reservationId || 'unknown'}`);
            channel.ack(originalMsg);
        }
        catch (err) {
            this.logger.error('Error processing reservation', err);
            try {
                const deathHeader = originalMsg?.properties?.headers?.['x-death'];
                let attempts = 0;
                if (Array.isArray(deathHeader) && deathHeader.length > 0) {
                    attempts = deathHeader.reduce((acc, d) => acc + (d.count || 0), 0);
                }
                const MAX_RETRIES = 3;
                if (attempts >= MAX_RETRIES) {
                    this.logger.warn(`Message reached max retries (${attempts}). Sending to DLX (nack requeue=false)`);
                    channel.nack(originalMsg, false, false); // send to DLX
                }
                else {
                    this.logger.log(`Nacking message for retry (attempt ${attempts + 1})`);
                    channel.nack(originalMsg, false, true); // requeue
                }
            }
            catch (e) {
                this.logger.error('Error ack/nack message', e);
            }
        }
    }
};
__decorate([
    (0, microservices_1.EventPattern)('reservation.created'),
    __param(0, (0, microservices_1.Payload)()),
    __param(1, (0, microservices_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, microservices_1.RmqContext]),
    __metadata("design:returntype", Promise)
], SpacesConsumer.prototype, "handleReservation", null);
SpacesConsumer = SpacesConsumer_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [spaces_service_1.SpacesService,
        idempotency_service_1.IdempotencyService])
], SpacesConsumer);
exports.SpacesConsumer = SpacesConsumer;
