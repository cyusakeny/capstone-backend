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
exports.CreateReportDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_1 = require("@prisma/client");
class CreateReportDto {
    reporterName;
    reporterPhone;
    reporterEmail;
    category;
    title;
    description;
    location;
    latitude;
    longitude;
    incident_date;
    incident_time;
    status;
}
exports.CreateReportDto = CreateReportDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe', description: 'The name of the reporter', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "reporterName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+1234567890', description: 'The phone number of the reporter', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "reporterPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'reporter@example.com', description: 'The email of the reporter', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "reporterEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Theft', description: 'The category of the crime' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Robbery at Main St', description: 'The title of the report' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'A detailed description of the incident...', description: 'The description of the report' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Main St, Downtown', description: 'The location of the incident' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12.3456', description: 'The latitude of the location' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '65.4321', description: 'The longitude of the location' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2023-10-01T10:00:00.000Z', description: 'The date of the incident' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], CreateReportDto.prototype, "incident_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '10:00 AM', description: 'The time of the incident' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "incident_time", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Status, default: client_1.Status.SUBMITTED, description: 'The status of the report' }),
    (0, class_validator_1.IsEnum)(client_1.Status),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateReportDto.prototype, "status", void 0);
//# sourceMappingURL=create-report.dto.js.map