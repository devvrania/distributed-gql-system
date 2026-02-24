import { NestFactory } from '@nestjs/core';
import { ProductsServiceModule } from './products-service.module';

async function bootstrap() {
  const app = await NestFactory.create(ProductsServiceModule);
  await app.listen(4002);
  console.log(`Products service is running on: http://localhost:4002/graphql`);
}
bootstrap();
