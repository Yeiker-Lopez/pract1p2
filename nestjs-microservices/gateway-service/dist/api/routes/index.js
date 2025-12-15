"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
// This router is a simple placeholder for non-Nest usage.
const router = (0, express_1.Router)();
router.get('/spaces', (_req, res) => res.status(501).json({ message: 'Use NestJS controller' }));
router.post('/reservations', (_req, res) => res.status(501).json({ message: 'Use NestJS controller' }));
exports.default = router;
