import { NestFactory } from '@nestjs/core';
import { OrdersServiceModule } from './orders-service.module';

async function bootstrap() {
  const app = await NestFactory.create(OrdersServiceModule);
  await app.listen(4003);
  console.log(`Orders service is running on: http://localhost:4003/graphql`);
}
bootstrap();
