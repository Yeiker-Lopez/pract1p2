"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const gateway_controller_1 = require("./api/controllers/gateway.controller");
const reservations_client_1 = require("./clients/reservations.client");
const spaces_client_1 = require("./clients/spaces.client");
const microservices_1 = require("@nestjs/microservices");
const transport_config_1 = require("./config/transport.config");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        controllers: [gateway_controller_1.GatewayController],
        providers: [
            reservations_client_1.ReservationsClient,
            spaces_client_1.SpacesClient,
            {
                provide: 'RESERVATIONS_SERVICE',
                useFactory: () => ({
                    transport: microservices_1.Transport.RMQ,
                    options: transport_config_1.transportConfig.reservations,
                }),
            },
            {
                provide: 'SPACES_SERVICE',
                useFactory: () => ({
                    transport: microservices_1.Transport.RMQ,
                    options: transport_config_1.transportConfig.spaces,
                }),
            },
        ],
    })
], AppModule);
exports.AppModule = AppModule;
