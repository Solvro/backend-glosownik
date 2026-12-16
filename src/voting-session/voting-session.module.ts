import { Module } from "@nestjs/common";

import { VotingSessionController } from "./voting-session.controller";
import { VotingSessionService } from "./voting-session.service";

@Module({
  providers: [VotingSessionService],
  controllers: [VotingSessionController],
})
export class VotingSessionModule {}
