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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceEventsPublisher = void 0;
const common_1 = require("@nestjs/common");
const eventemitter2_1 = require("eventemitter2");
const space_created_event_1 = require("../space-created.event");
const space_updated_event_1 = require("../space-updated.event");
const space_deleted_event_1 = require("../space-deleted.event");
let SpaceEventsPublisher = class SpaceEventsPublisher {
    constructor(eventEmitter) {
        this.eventEmitter = eventEmitter;
    }
    // Ahora recibe el objeto 'Space' completo
    publishSpaceCreated(space) {
        const event = new space_created_event_1.SpaceCreatedEvent(space.id, space.name, space.location, space.capacity);
        this.eventEmitter.emit('space.created', event);
    }
    // Ahora recibe el objeto 'Space' completo (actualizado)
    publishSpaceUpdated(space) {
        const event = new space_updated_event_1.SpaceUpdatedEvent(space.id, space.name, space.location, space.capacity);
        this.eventEmitter.emit('space.updated', event);
    }
    // Solo necesita el ID
    publishSpaceDeleted(spaceId) {
        const event = new space_deleted_event_1.SpaceDeletedEvent(spaceId);
        this.eventEmitter.emit('space.deleted', event);
    }
};
SpaceEventsPublisher = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [eventemitter2_1.EventEmitter2])
], SpaceEventsPublisher);
exports.SpaceEventsPublisher = SpaceEventsPublisher;
