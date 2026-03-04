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
exports.EvidenceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const evidence_service_1 = require("./evidence.service");
const create_evidence_dto_1 = require("./dto/create-evidence.dto");
const update_evidence_dto_1 = require("./dto/update-evidence.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let EvidenceController = class EvidenceController {
    evidenceService;
    constructor(evidenceService) {
        this.evidenceService = evidenceService;
    }
    create(createEvidenceDto, req) {
        return this.evidenceService.create(createEvidenceDto, req.user);
    }
    findAll() {
        return this.evidenceService.findAll();
    }
    findOne(id) {
        return this.evidenceService.findOne(id);
    }
    findByReport(reportId) {
        return this.evidenceService.findByReport(reportId);
    }
    update(id, updateEvidenceDto, req) {
        return this.evidenceService.update(id, updateEvidenceDto, req.user);
    }
    remove(id, req) {
        return this.evidenceService.remove(id, req.user);
    }
};
exports.EvidenceController = EvidenceController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new evidence entry' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'The evidence has been successfully created.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Report or File not found.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_evidence_dto_1.CreateEvidenceDto, Object]),
    __metadata("design:returntype", void 0)
], EvidenceController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all evidence entries' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns all evidence.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EvidenceController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a specific evidence entry by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns the evidence entry.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Evidence not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EvidenceController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('report/:reportId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all evidence entries for a specific report' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns all evidence for the report.' }),
    __param(0, (0, common_1.Param)('reportId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EvidenceController.prototype, "findByReport", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update an evidence entry' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'The evidence has been successfully updated.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Evidence not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_evidence_dto_1.UpdateEvidenceDto, Object]),
    __metadata("design:returntype", void 0)
], EvidenceController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an evidence entry' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'The evidence has been successfully deleted.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Evidence not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], EvidenceController.prototype, "remove", null);
exports.EvidenceController = EvidenceController = __decorate([
    (0, swagger_1.ApiTags)('evidence'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('evidence'),
    __metadata("design:paramtypes", [evidence_service_1.EvidenceService])
], EvidenceController);
//# sourceMappingURL=evidence.controller.js.map