import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { VotersListResponseDto } from "./dto/voters-list-response.dto";

@Injectable()
export class VotingSessionService {
  constructor(private prismaService: PrismaService) {}

  createVotingSession(): string {
    return "temp";
  }

  async getVotersList(
    votingId: string,
    adminId: string,
  ): Promise<VotersListResponseDto> {
    const findSession = await this.prismaService.database.orm.voting_session
      .where({ id: votingId })
      .first();
    if (findSession == null) {
      throw new NotFoundException(
        `VotingSession with id ${votingId} not found`,
      );
    }
    if (findSession.adminId !== adminId) {
      throw new ForbiddenException(
        "You don't have access to this voting session",
      );
    }
    return {
      id: findSession.id,
      votersList: findSession.votersList,
      updatedAt: findSession.updatedAt,
    };
  }
}
