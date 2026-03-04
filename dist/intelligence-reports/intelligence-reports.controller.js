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
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntelligenceReportsController = void 0;
const common_1 = require("@nestjs/common");
const intelligence_reports_service_1 = require("./intelligence-reports.service");
const create_intelligence_report_dto_1 = require("./dto/create-intelligence-report.dto");
const update_intelligence_report_dto_1 = require("./dto/update-intelligence-report.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let IntelligenceReportsController = class IntelligenceReportsController {
    intelligenceReportsService;
    constructor(intelligenceReportsService) {
        this.intelligenceReportsService = intelligenceReportsService;
    }
    create(createDto) {
        return this.intelligenceReportsService.create(createDto);
    }
    findAll() {
        return this.intelligenceReportsService.findAll();
    }
    findAssigned(req) {
        return this.intelligenceReportsService.findAssignedToOfficer(req.user.userId);
    }
    findSubmitted(req) {
        return this.intelligenceReportsService.findSubmittedByOfficer(req.user.userId);
    }
    findOne(id) {
        return this.intelligenceReportsService.findOne(id);
    }
    update(id, updateDto) {
        return this.intelligenceReportsService.update(id, updateDto);
    }
    remove(id) {
        return this.intelligenceReportsService.remove(id);
    }
};
exports.IntelligenceReportsController = IntelligenceReportsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new intelligence report' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'The intelligence report has been successfully created.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_intelligence_report_dto_1.CreateIntelligenceReportDto]),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all intelligence reports' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('assigned'),
    (0, swagger_1.ApiOperation)({ summary: 'Get intelligence reports assigned to the current officer' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "findAssigned", null);
__decorate([
    (0, common_1.Get)('submitted'),
    (0, swagger_1.ApiOperation)({ summary: 'Get intelligence reports submitted by the current officer' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "findSubmitted", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get an intelligence report by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update an intelligence report' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_intelligence_report_dto_1.UpdateIntelligenceReportDto]),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an intelligence report' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], IntelligenceReportsController.prototype, "remove", null);
exports.IntelligenceReportsController = IntelligenceReportsController = __decorate([
    (0, swagger_1.ApiTags)('intelligence-reports'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('intelligence-reports'),
    __metadata("design:paramtypes", [intelligence_reports_service_1.IntelligenceReportsService])
], IntelligenceReportsController);
//# sourceMappingURL=intelligence-reports.controller.js.map