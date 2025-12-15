"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceCreatedEvent = void 0;
class SpaceCreatedEvent {
    // El constructor ahora acepta las fechas como parámetros opcionales.
    constructor(id, name, location, capacity, createdAt = new Date() // Si no se pasa, usa la fecha actual.
    ) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.capacity = capacity;
        this.createdAt = createdAt;
    }
}
exports.SpaceCreatedEvent = SpaceCreatedEvent;
