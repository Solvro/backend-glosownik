import { AllowAnonymous } from "@thallesp/nestjs-better-auth";

import { Controller, Get, Header } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

import { AppService } from "./app.service";

@ApiTags("app")
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @AllowAnonymous()
  @Header("Content-type", "text/html; charset=utf-8")
  @ApiOkResponse()
  @ApiOperation({ description: "Test backend" })
  getHello(): string {
    return this.appService.getHello();
  }
}
