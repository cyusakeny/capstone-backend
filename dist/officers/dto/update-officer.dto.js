"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOfficerDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_officer_dto_1 = require("./create-officer.dto");
class UpdateOfficerDto extends (0, swagger_1.PartialType)(create_officer_dto_1.CreateOfficerDto) {
}
exports.UpdateOfficerDto = UpdateOfficerDto;
//# sourceMappingURL=update-officer.dto.js.map