import { Session } from "@thallesp/nestjs-better-auth";
import type { UserSession } from "@thallesp/nestjs-better-auth";

import { Controller, Post } from "@nestjs/common";
import {
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";

import { CreateVotingSessionResponseDto } from "./dto/create-voting-session-response.dto";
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
}
