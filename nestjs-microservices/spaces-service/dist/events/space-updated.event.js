"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceUpdatedEvent = void 0;
class SpaceUpdatedEvent {
    // El constructor acepta los campos actualizados y una fecha opcional de actualización.
    constructor(id, name, location, capacity, updatedAt = new Date() // Si no se pasa, usa la fecha actual.
    ) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.capacity = capacity;
        this.updatedAt = updatedAt;
    }
}
exports.SpaceUpdatedEvent = SpaceUpdatedEvent;
