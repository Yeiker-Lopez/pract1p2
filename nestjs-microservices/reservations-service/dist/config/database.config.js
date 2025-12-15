"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const reservation_entity_1 = require("../reservations/entities/reservation.entity");
const defaultConfig = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: +(process.env.DB_PORT || 5432),
    username: process.env.DB_USERNAME || 'user_reservations',
    password: process.env.DB_PASSWORD || 'password_reservations',
    database: process.env.DB_NAME || 'db_reservations',
    entities: [reservation_entity_1.Reservation],
    synchronize: true,
};
exports.databaseConfig = process.env.DATABASE_URL
    ? {
        type: 'postgres',
        url: process.env.DATABASE_URL,
        entities: [reservation_entity_1.Reservation],
        synchronize: true,
    }
    : defaultConfig;
