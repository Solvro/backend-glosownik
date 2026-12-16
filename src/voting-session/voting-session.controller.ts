import { Controller, Post } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

import { VotingSessionService } from "./voting-session.service";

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
}
