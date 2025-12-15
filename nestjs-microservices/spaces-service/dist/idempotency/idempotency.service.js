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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var IdempotencyService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdempotencyService = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = __importDefault(require("ioredis")); // Importa el constructor de Redis como 'default'
let IdempotencyService = IdempotencyService_1 = class IdempotencyService {
    constructor() {
        this.logger = new common_1.Logger(IdempotencyService_1.name);
        this.processedCount = 0;
        this.duplicateCount = 0;
        const url = process.env.REDIS_URL || 'redis://localhost:6379';
        // El constructor de Redis se usa aquí
        this.client = new ioredis_1.default(url);
        this.client.on('error', (err) => this.logger.error('Redis error', err));
    }
    async markIfNotProcessed(key, ttlSeconds = 86400) {
        // SET key value NX EX ttl  => returns 'OK' if set, null if already exists
        const res = await this.client.set(key, '1', 'EX', ttlSeconds, 'NX');
        const ok = res === 'OK';
        if (ok)
            this.processedCount += 1;
        else
            this.duplicateCount += 1;
        return ok;
    }
    async isProcessed(key) {
        const val = await this.client.get(key);
        return val !== null;
    }
    getMetrics() {
        return {
            processed: this.processedCount,
            duplicates: this.duplicateCount,
        };
    }
    async onModuleDestroy() {
        try {
            await this.client.quit();
        }
        catch (err) {
            this.logger.warn('Error closing Redis client', err);
        }
    }
};
IdempotencyService = IdempotencyService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], IdempotencyService);
exports.IdempotencyService = IdempotencyService;
