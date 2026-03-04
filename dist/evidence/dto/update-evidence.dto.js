"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEvidenceDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_evidence_dto_1 = require("./create-evidence.dto");
class UpdateEvidenceDto extends (0, swagger_1.PartialType)(create_evidence_dto_1.CreateEvidenceDto) {
}
exports.UpdateEvidenceDto = UpdateEvidenceDto;
//# sourceMappingURL=update-evidence.dto.js.map