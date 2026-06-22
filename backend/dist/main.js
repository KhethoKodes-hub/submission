"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const express_1 = require("express");
const helmet_1 = __importDefault(require("helmet"));
const app_module_1 = require("./app.module");
const app_config_1 = require("./common/config/app.config");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.enableCors({
        origin: app_config_1.appConfig.allowedOrigins,
        methods: ['POST', 'OPTIONS'],
        credentials: false,
    });
    app.use((0, helmet_1.default)());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: false },
    }));
    app.use((0, express_1.json)({ limit: '25kb' }));
    app.set('trust proxy', 1);
    await app.listen(app_config_1.appConfig.port);
    // eslint-disable-next-line no-console
    console.log(`API listening on port ${app_config_1.appConfig.port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map