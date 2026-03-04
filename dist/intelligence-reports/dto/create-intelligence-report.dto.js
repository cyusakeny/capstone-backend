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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateIntelligenceReportDto = exports.IntelligencePriority = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var IntelligencePriority;
(function (IntelligencePriority) {
    IntelligencePriority["ROUTINE"] = "ROUTINE";
    IntelligencePriority["URGENT"] = "URGENT";
    IntelligencePriority["HIGH"] = "HIGH";
})(IntelligencePriority || (exports.IntelligencePriority = IntelligencePriority = {}));
class CreateIntelligenceReportDto {
    reportId;
    title;
    description;
    priority;
    officerSubmittingId;
    officerSubmittingNames;
    officerReceivingId;
    officerReceivingNames;
}
exports.CreateIntelligenceReportDto = CreateIntelligenceReportDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The ID of the associated crime report', example: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "reportId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The title of the intelligence report', example: 'Suspect movement update' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Detailed description of the intelligence', example: 'Suspect was spotted at...' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: IntelligencePriority, default: IntelligencePriority.ROUTINE }),
    (0, class_validator_1.IsEnum)(IntelligencePriority),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "priority", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the officer submitting the report' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "officerSubmittingId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Name of the officer submitting the report', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "officerSubmittingNames", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the officer receiving the report' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "officerReceivingId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Name of the officer receiving the report', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateIntelligenceReportDto.prototype, "officerReceivingNames", void 0);
//# sourceMappingURL=create-intelligence-report.dto.js.map