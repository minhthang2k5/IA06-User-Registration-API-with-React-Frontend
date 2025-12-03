"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const config_1 = require("@nestjs/config");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
    }));
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT', 3000);
    const clientUrl = configService.get('CLIENT_URL');
    if (clientUrl) {
        const origins = clientUrl
            .split(',')
            .map((origin) => origin.trim())
            .filter((origin) => origin.length > 0);
        app.enableCors({
            origin: origins.length > 0 ? origins : undefined,
            credentials: true
        });
    }
    else {
        app.enableCors();
    }
    await app.listen(port);
    common_1.Logger.log(`🚀 Application is running on: http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map