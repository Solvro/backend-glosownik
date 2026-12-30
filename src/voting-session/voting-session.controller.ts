import { Body, Controller, Param, Patch, Post, Get } from "@nestjs/common";
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { VotingSessionService } from "./voting-session.service";
import { UpdateMetaDto } from "./dto/update-meta.dto";
import { AllowAnonymous, Session } from "@thallesp/nestjs-better-auth";
import type { UserSession } from "@thallesp/nestjs-better-auth";
import { VotingSessionMetaResponseDto } from "./dto/response-meta.dto";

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

  @Get(":votingId/meta")
  @AllowAnonymous()
  @ApiOperation({ description: "Get voting session meta data" })
  @ApiOkResponse({
    description: "Voting meta get success",
    type: VotingSessionMetaResponseDto,
  })
  @ApiNotFoundResponse({
    description: "Voting session not found",
  })
  async get(@Param("votingId") id: string) {
    return await this.votingSessionService.getMetaService(id);
  }

  @Patch(":votingId/meta")
  @ApiOperation({ description: "Update voting session meta data" })
  @ApiOkResponse({ description: "Voting meta data update success" })
  @ApiNotFoundResponse({ description: "Voting session not found" })
  @ApiForbiddenResponse({
    description: "User not allowed to update voting session meta data",
  })
  @ApiUnauthorizedResponse({ description: "User not authenticated" })
  async updateMeta(
    @Param("votingId") id: string,
    @Body() updateMetaDto: UpdateMetaDto,
    @Session() session: UserSession,
  ) {
    return await this.votingSessionService.updateMetaService(
      id,
      updateMetaDto,
      session,
    );
  }
}
