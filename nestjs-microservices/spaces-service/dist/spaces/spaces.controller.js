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
var SpacesController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpacesController = void 0;
const common_1 = require("@nestjs/common");
const spaces_service_1 = require("./spaces.service");
const create_space_dto_1 = require("./dto/create-space.dto");
const update_space_dto_1 = require("./dto/update-space.dto");
const space_entity_1 = require("./entities/space.entity");
const idempotency_service_1 = require("../idempotency/idempotency.service");
let SpacesController = SpacesController_1 = class SpacesController {
    constructor(spacesService, idempotencyService) {
        this.spacesService = spacesService;
        this.idempotencyService = idempotencyService;
        this.logger = new common_1.Logger(SpacesController_1.name);
    }
    create(createSpaceDto) {
        this.logger.log(`Creando espacio: ${createSpaceDto.name}`);
        return this.spacesService.create(createSpaceDto);
    }
    findAll() {
        this.logger.log('Obteniendo todos los espacios');
        return this.spacesService.findAll();
    }
    getMetrics() {
        this.logger.log('Obteniendo métricas de idempotencia');
        return this.idempotencyService.getMetrics();
    }
    findOne(id) {
        const spaceId = parseInt(id, 10);
        if (isNaN(spaceId)) {
            throw new Error('ID inválido');
        }
        this.logger.log(`Obteniendo espacio con ID: ${spaceId}`);
        return this.spacesService.findOne(spaceId);
    }
    update(id, updateSpaceDto) {
        const spaceId = parseInt(id, 10);
        if (isNaN(spaceId)) {
            throw new Error('ID inválido');
        }
        this.logger.log(`Actualizando espacio con ID: ${spaceId}`);
        return this.spacesService.update(spaceId, updateSpaceDto);
    }
    remove(id) {
        const spaceId = parseInt(id, 10);
        if (isNaN(spaceId)) {
            throw new Error('ID inválido');
        }
        this.logger.log(`Eliminando espacio con ID: ${spaceId}`);
        this.spacesService.remove(spaceId);
        return { message: `Espacio ${spaceId} eliminado correctamente` };
    }
};
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_space_dto_1.CreateSpaceDto]),
    __metadata("design:returntype", space_entity_1.Space)
], SpacesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], SpacesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('metrics'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Object)
], SpacesController.prototype, "getMetrics", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", space_entity_1.Space)
], SpacesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_space_dto_1.UpdateSpaceDto]),
    __metadata("design:returntype", space_entity_1.Space)
], SpacesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Object)
], SpacesController.prototype, "remove", null);
SpacesController = SpacesController_1 = __decorate([
    (0, common_1.Controller)('spaces'),
    __metadata("design:paramtypes", [spaces_service_1.SpacesService,
        idempotency_service_1.IdempotencyService])
], SpacesController);
exports.SpacesController = SpacesController;
