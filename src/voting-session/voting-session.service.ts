import { Injectable } from "@nestjs/common";

import { VotingStatus } from "../generated/prisma/enums";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class VotingSessionService {
  constructor(private readonly prisma: PrismaService) {}

  private async generateVotingName(adminId: string) {
    const count = await this.prisma.votingSession.count({ where: { adminId } });
    return `Nowe głosowanie ${String(count + 1)}`;
  }

  async createVotingSession(adminId: string): Promise<{ id: string }> {
    const votingName = await this.generateVotingName(adminId);

    return this.prisma.votingSession.create({
      data: {
        id: crypto.randomUUID(),
        name: votingName,
        status: VotingStatus.SCHEDULED,
        adminId,
      },
      select: { id: true },
    });
  }
}
