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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const login_dto_1 = require("./dto/login.dto");
const create_user_dto_1 = require("../users/dto/create-user.dto");
const create_officer_dto_1 = require("../officers/dto/create-officer.dto");
const swagger_1 = require("@nestjs/swagger");
const users_service_1 = require("../users/users.service");
const officers_service_1 = require("../officers/officers.service");
const officer_login_dto_1 = require("./dto/officer-login.dto");
let AuthController = class AuthController {
    authService;
    usersService;
    officersService;
    constructor(authService, usersService, officersService) {
        this.authService = authService;
        this.usersService = usersService;
        this.officersService = officersService;
    }
    async login(loginDto) {
        const validatedUser = await this.authService.validateUser(loginDto.email, loginDto.password);
        if (!validatedUser) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.authService.login(validatedUser);
    }
    async officerLogin(officerLoginDto) {
        const validatedOfficer = await this.authService.validateOfficerByBadge(officerLoginDto.badgeNumber, officerLoginDto.password);
        if (!validatedOfficer) {
            throw new common_1.UnauthorizedException('Invalid badge number or password');
        }
        return this.authService.login(validatedOfficer);
    }
    async registerUser(createUserDto) {
        const existing = await this.usersService.findByEmail(createUserDto.email);
        if (existing) {
            throw new common_1.ConflictException('Email already exists');
        }
        return this.usersService.create(createUserDto);
    }
    async registerOfficer(createOfficerDto) {
        const existing = await this.officersService.findByEmail(createOfficerDto.email);
        if (existing) {
            throw new common_1.ConflictException('Email already exists');
        }
        return this.officersService.create(createOfficerDto);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('login'),
    (0, swagger_1.ApiOperation)({ summary: 'Login for users (Citizens)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Return JWT token.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('login/officer'),
    (0, swagger_1.ApiOperation)({ summary: 'Login for officers using badge number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Return JWT token.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [officer_login_dto_1.OfficerLoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "officerLogin", null);
__decorate([
    (0, common_1.Post)('register/user'),
    (0, swagger_1.ApiOperation)({ summary: 'Register a new user' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'User registered.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerUser", null);
__decorate([
    (0, common_1.Post)('register/officer'),
    (0, swagger_1.ApiOperation)({ summary: 'Register a new officer' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Officer registered.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_officer_dto_1.CreateOfficerDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerOfficer", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('auth'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        users_service_1.UsersService,
        officers_service_1.OfficersService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map