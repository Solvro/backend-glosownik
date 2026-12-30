import { Body, Controller, Param, Patch, Post, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

import { VotingSessionService } from "./voting-session.service";
import { UpdateMetaDto } from "./dto/update-meta.dto";
import { AllowAnonymous } from "@thallesp/nestjs-better-auth";

@Controller("voting-session")
@ApiTags("voting-session")
export class VotingSessionController {
  constructor(private votingSessionService: VotingSessionService) {}

  @Post()
  @ApiOperation({ description: "Zmienic to potem" })
  @ApiOkResponse({ description: "to też" })
  create(): string {
    return this.votingSessionService.createVotingSession();
  }

  @Get(":id/meta")
  @AllowAnonymous()
  @ApiOperation({ description: "Get voting session meta data" })
  @ApiOkResponse({ description: "Voting meta get success" })
  get(@Param("id") id: string) {
    return this.votingSessionService.getMetaService(id);
  }

  @Patch(":id/meta")
  @ApiOperation({ description: "Update voting session meta data" })
  @ApiOkResponse({ description: "Voting meta data update success" })
  updateMeta(@Param("id") id: string, @Body() updateMetaDto: UpdateMetaDto) {
    return this.votingSessionService.updateMetaService(id, updateMetaDto);
  }
}
