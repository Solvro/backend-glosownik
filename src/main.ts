import { NestFactory } from "@nestjs/core";

import { AppModule } from "./app.module";

function getOrigins(): string[] {
  return (process.env.CORS_ORIGIN ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false, //required for better auth
    //bodyParser functionality is restored in app.module.ts file
  });
  app.enableCors({
    origin: getOrigins(),
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
