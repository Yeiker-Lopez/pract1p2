"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceEventsConsumer = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
let SpaceEventsConsumer = class SpaceEventsConsumer {
    constructor(reservationsService) {
        this.reservationsService = reservationsService;
    }
    async handleSpaceCreated(space) {
        // Logic to handle space created event
        await this.reservationsService.updateAvailableSpaces(space);
    }
    async handleSpaceUpdated(space) {
        // Logic to handle space updated event
        await this.reservationsService.updateAvailableSpaces(space);
    }
    async handleSpaceDeleted(spaceId) {
        // Logic to handle space deleted event
        await this.reservationsService.removeSpaceFromReservations(spaceId);
    }
};
__decorate([
    (0, microservices_1.MessagePattern)('space_created'),
    __param(0, (0, microservices_1.Payload)())
], SpaceEventsConsumer.prototype, "handleSpaceCreated", null);
__decorate([
    (0, microservices_1.MessagePattern)('space_updated'),
    __param(0, (0, microservices_1.Payload)())
], SpaceEventsConsumer.prototype, "handleSpaceUpdated", null);
__decorate([
    (0, microservices_1.MessagePattern)('space_deleted'),
    __param(0, (0, microservices_1.Payload)())
], SpaceEventsConsumer.prototype, "handleSpaceDeleted", null);
SpaceEventsConsumer = __decorate([
    (0, common_1.Injectable)()
], SpaceEventsConsumer);
exports.SpaceEventsConsumer = SpaceEventsConsumer;
