import { NestFactory } from '@nestjs/core';
import { GatewayServiceModule } from './gateway-service.module';

async function bootstrap() {
  const app = await NestFactory.create(GatewayServiceModule);
  await app.listen(4000);
  console.log(`Gateway is running on: http://localhost:4000/graphql`);
}
bootstrap();
