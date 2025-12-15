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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const reservation_entity_1 = require("./entities/reservation.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const idempotency_entity_1 = require("./entities/idempotency.entity");
let ReservationsService = class ReservationsService {
    constructor(reservationRepo, idempotencyRepo, dataSource) {
        this.reservationRepo = reservationRepo;
        this.idempotencyRepo = idempotencyRepo;
        this.dataSource = dataSource;
    }
    async create(createReservationDto, idempotencyKey) {
        // If idempotencyKey provided, check if processed
        if (idempotencyKey) {
            const existing = await this.idempotencyRepo.findOne({ where: { key: idempotencyKey } });
            if (existing) {
                return this.reservationRepo.findOne({ where: { id: existing.reservationId } });
            }
        }
        return await this.dataSource.transaction(async (manager) => {
            const reservationRepo = manager.getRepository(reservation_entity_1.Reservation);
            const idempotencyRepo = manager.getRepository(idempotency_entity_1.IdempotencyKey);
            const resEntity = reservationRepo.create({
                spaceId: Number(createReservationDto.spaceId),
                userId: Number(createReservationDto.userId || 0),
                startDate: new Date(createReservationDto.startDate),
                endDate: new Date(createReservationDto.endDate),
                isActive: true,
            });
            const saved = await reservationRepo.save(resEntity);
            if (idempotencyKey) {
                const rec = idempotencyRepo.create({ key: idempotencyKey, reservationId: saved.id });
                await idempotencyRepo.save(rec);
            }
            return saved;
        });
    }
    async findAll() {
        return this.reservationRepo.find();
    }
    async findOne(id) {
        return this.reservationRepo.findOne(id);
    }
    async remove(id) {
        await this.reservationRepo.delete(id);
    }
};
ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(reservation_entity_1.Reservation)),
    __param(1, (0, typeorm_2.InjectRepository)(idempotency_entity_1.IdempotencyKey)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        typeorm_1.DataSource])
], ReservationsService);
exports.ReservationsService = ReservationsService;
