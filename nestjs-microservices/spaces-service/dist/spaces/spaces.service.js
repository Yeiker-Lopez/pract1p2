"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpacesService = void 0;
const common_1 = require("@nestjs/common");
let SpacesService = class SpacesService {
    constructor() {
        this.spaces = [];
        this.idCounter = 1;
    }
    create(createSpaceDto) {
        this.validateSpaceData(createSpaceDto);
        const now = new Date();
        const newSpace = {
            id: this.idCounter++,
            name: createSpaceDto.name,
            location: createSpaceDto.location || '',
            capacity: createSpaceDto.capacity,
            description: createSpaceDto.description || '',
            createdAt: now.toISOString(),
            updatedAt: now.toISOString(),
        };
        this.spaces.push(newSpace);
        return newSpace;
    }
    findAll() {
        return [...this.spaces];
    }
    findOne(id) {
        const space = this.spaces.find(s => s.id === id);
        if (!space) {
            throw new common_1.NotFoundException(`Espacio con ID ${id} no encontrado`);
        }
        return space;
    }
    update(id, updateSpaceDto) {
        const space = this.findOne(id);
        this.validateSpaceData(updateSpaceDto);
        const updatedSpace = {
            ...space,
            name: updateSpaceDto.name || space.name,
            location: updateSpaceDto.location || space.location,
            capacity: updateSpaceDto.capacity ?? space.capacity,
            description: updateSpaceDto.description || space.description,
            updatedAt: new Date().toISOString(),
            createdAt: space.createdAt,
            id: space.id,
        };
        const index = this.spaces.findIndex(s => s.id === id);
        this.spaces[index] = updatedSpace;
        return updatedSpace;
    }
    remove(id) {
        const initialLength = this.spaces.length;
        this.spaces = this.spaces.filter(s => s.id !== id);
        if (this.spaces.length === initialLength) {
            throw new common_1.NotFoundException(`Espacio con ID ${id} no encontrado`);
        }
    }
    async applyReservation(payload) {
        if (!payload) {
            throw new common_1.BadRequestException('Payload de reservación requerido');
        }
        const spaceId = this.extractSpaceId(payload);
        if (!spaceId) {
            throw new common_1.BadRequestException('ID de espacio (espacioId o spaceId) requerido en el payload');
        }
        const space = this.findOne(spaceId);
        if (!this.isValidCapacity(space.capacity)) {
            throw new common_1.BadRequestException('Capacidad inválida para el espacio');
        }
        if (space.capacity <= 0) {
            throw new common_1.BadRequestException(`Espacio ${spaceId} sin capacidad disponible`);
        }
        space.capacity -= 1;
    }
    validateSpaceData(data) {
        if (!data.name || data.name.trim().length === 0) {
            throw new common_1.BadRequestException('El nombre del espacio es requerido');
        }
        if (data.capacity !== undefined && !this.isValidCapacity(data.capacity)) {
            throw new common_1.BadRequestException('La capacidad debe ser un número positivo');
        }
    }
    extractSpaceId(payload) {
        const id = payload?.espacioId ?? payload?.spaceId;
        return id ? Number(id) : undefined;
    }
    isValidCapacity(capacity) {
        return typeof capacity === 'number' && capacity >= 0 && Number.isInteger(capacity);
    }
};
SpacesService = __decorate([
    (0, common_1.Injectable)()
], SpacesService);
exports.SpacesService = SpacesService;
