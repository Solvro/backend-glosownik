import { Session } from "@thallesp/nestjs-better-auth";
import type { UserSession } from "@thallesp/nestjs-better-auth";

import { Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import {
  ApiCookieAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";

import { CreateVotingSessionResponseDto } from "./dto/create-voting-session-response.dto";
import { VotingSessionService } from "./voting-session.service";

@Controller("voting-session")
@ApiTags("voting-session")
export class VotingSessionController {
  constructor(private votingSessionService: VotingSessionService) {}

  @ApiCookieAuth()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Create new VotingSession",
    description:
      "Create new VotingSession with default data: " +
      '\n\n -> name = "Nowe głosowanie" < N > (N is number of created VotingSessions + 1), ' +
      "\n\n -> status = SCHEDULED, " +
      "\n\n -> id = generated, " +
      "\n\n ->  adminId = active admin id",
  })
  @ApiResponse({
    status: 201,
    description: "Voting session created",
    type: CreateVotingSessionResponseDto,
  })
  async create(@Session() session: UserSession) {
    return this.votingSessionService.createVotingSession(session.user.id);
  }
}
