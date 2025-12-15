"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const rmqUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [rmqUrl],
            queue: 'spaces_queue',
            queueOptions: {
                durable: true,
                arguments: {
                    'x-dead-letter-exchange': 'dlx',
                    'x-dead-letter-routing-key': 'spaces.dlx',
                },
            },
        },
    });
    await app.startAllMicroservices();
    await app.listen(3000);
}
bootstrap();
