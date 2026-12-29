import { Session } from "@thallesp/nestjs-better-auth";
import type { UserSession } from "@thallesp/nestjs-better-auth";

import { Controller, Get, Param, Post } from "@nestjs/common";
import {
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";

import { CreateVotingSessionResponseDto } from "./dto/create-voting-session-response.dto";
import { VotersListResponseDto } from "./dto/voters-list-response.dto";
import { VotingSessionService } from "./voting-session.service";

@Controller("voting-session")
@ApiTags("voting-session")
@ApiCookieAuth()
export class VotingSessionController {
  constructor(private votingSessionService: VotingSessionService) {}

  @Post()
  @ApiOperation({
    description: "Create new voting-session record only by Admins",
  })
  @ApiCreatedResponse({
    description: "Voting session has been successfully created",
    type: CreateVotingSessionResponseDto,
  })
  @ApiUnauthorizedResponse({ description: "Admin is not logged in" })
  async create(@Session() session: UserSession) {
    return this.votingSessionService.createVotingSession(session.user.id);
  }

  @ApiOperation({
    description: "Get voters list from voting session",
  })
  @ApiOkResponse({
    description: "VotersList has been successfully taken",
    type: VotersListResponseDto,
  })
  @ApiUnauthorizedResponse({
    description: "Admin didn't log in",
  })
  @ApiForbiddenResponse({
    description: "Admin doesn't have access to this session",
  })
  @ApiNotFoundResponse({
    description: "This session doesn't exist",
  })
  @ApiCookieAuth()
  @Get("/:votingId/votersList")
  async getVotersList(
    @Param("votingId") votingId: string,
    @Session() session: UserSession,
  ) {
    return this.votingSessionService.getVotersList(votingId, session.user.id);
  }
}
