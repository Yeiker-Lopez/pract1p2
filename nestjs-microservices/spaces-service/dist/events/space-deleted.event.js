"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceDeletedEvent = void 0;
class SpaceDeletedEvent {
    // Solo necesita el ID y, opcionalmente, la fecha de eliminación.
    constructor(id, deletedAt = new Date()) {
        this.id = id;
        this.deletedAt = deletedAt;
    }
}
exports.SpaceDeletedEvent = SpaceDeletedEvent;
