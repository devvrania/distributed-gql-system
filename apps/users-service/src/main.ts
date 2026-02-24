import { NestFactory } from '@nestjs/core';
import { UsersServiceModule } from './users-service.module';

async function bootstrap() {
  const app = await NestFactory.create(UsersServiceModule);
  await app.listen(4001);
  console.log(`Users service is running on: http://localhost:4001/graphql`);
}
bootstrap();
