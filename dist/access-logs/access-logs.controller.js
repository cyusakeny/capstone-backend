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
exports.AccessLogsController = void 0;
const common_1 = require("@nestjs/common");
const access_logs_service_1 = require("./access-logs.service");
const swagger_1 = require("@nestjs/swagger");
let AccessLogsController = class AccessLogsController {
    accessLogsService;
    constructor(accessLogsService) {
        this.accessLogsService = accessLogsService;
    }
    async findAll() {
        return this.accessLogsService.findAll();
    }
    async findByUserId(userId) {
        return this.accessLogsService.findByUserId(userId);
    }
    async findByReportId(reportId) {
        return this.accessLogsService.findByReportId(reportId);
    }
};
exports.AccessLogsController = AccessLogsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all access logs' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AccessLogsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('user/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get access logs by user ID' }),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AccessLogsController.prototype, "findByUserId", null);
__decorate([
    (0, common_1.Get)('report/:reportId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get access logs by report ID' }),
    __param(0, (0, common_1.Param)('reportId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AccessLogsController.prototype, "findByReportId", null);
exports.AccessLogsController = AccessLogsController = __decorate([
    (0, swagger_1.ApiTags)('Access Logs'),
    (0, common_1.Controller)('access-logs'),
    __metadata("design:paramtypes", [access_logs_service_1.AccessLogsService])
], AccessLogsController);
//# sourceMappingURL=access-logs.controller.js.map