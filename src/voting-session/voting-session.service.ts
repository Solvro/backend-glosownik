import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { VotersListResponseDto } from "./dto/voters-list-response.dto";

import { PrismaService } from "../prisma/prisma.service";
import { CreateVotingSessionResponseDto } from "./dto/create-voting-session-response.dto";

@Injectable()
export class VotingSessionService {

  constructor(private readonly prisma: PrismaService) {}

  private async nameGenerator(userId: string) {
    const createdAmount = await this.prisma.database.orm.voting_session
      .where({ adminId: userId })
      .select("id")
      .all();
    return `Nowe głosowanie ${String(createdAmount.length + 1)}`;
  }

  async createVotingSession(
    adminId: string,
  ): Promise<CreateVotingSessionResponseDto> {
    const title = await this.nameGenerator(adminId);
    const now = new Date();

    const data = await this.prisma.database.orm.voting_session.create({
      id: crypto.randomUUID(),
      adminId,
      name: title,
      status: "SCHEDULED",
      createdAt: now,
      updatedAt: now,
    });

    return { votingId: data.id };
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
