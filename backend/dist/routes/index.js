"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRoutes = void 0;
const express_1 = require("express");
const authRoutes_1 = require("./authRoutes");
const userRoutes_1 = require("./userRoutes");
const incidentRoutes_1 = require("./incidentRoutes");
const aiRoutes_1 = require("./aiRoutes");
const reportRoutes_1 = require("./reportRoutes");
exports.apiRoutes = (0, express_1.Router)();
exports.apiRoutes.use('/auth', authRoutes_1.authRoutes);
exports.apiRoutes.use('/users', userRoutes_1.userRoutes);
exports.apiRoutes.use('/incidents', incidentRoutes_1.incidentRoutes);
exports.apiRoutes.use('/ai', aiRoutes_1.aiRoutes);
exports.apiRoutes.use('/reports', reportRoutes_1.reportRoutes);
exports.default = exports.apiRoutes;
//# sourceMappingURL=index.js.map