"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntelligenceReportsModule = void 0;
const common_1 = require("@nestjs/common");
const intelligence_reports_service_1 = require("./intelligence-reports.service");
const intelligence_reports_controller_1 = require("./intelligence-reports.controller");
const prisma_module_1 = require("../prisma/prisma.module");
let IntelligenceReportsModule = class IntelligenceReportsModule {
};
exports.IntelligenceReportsModule = IntelligenceReportsModule;
exports.IntelligenceReportsModule = IntelligenceReportsModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [intelligence_reports_controller_1.IntelligenceReportsController],
        providers: [intelligence_reports_service_1.IntelligenceReportsService],
        exports: [intelligence_reports_service_1.IntelligenceReportsService],
    })
], IntelligenceReportsModule);
//# sourceMappingURL=intelligence-reports.module.js.map