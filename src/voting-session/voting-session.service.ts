import { Injectable } from "@nestjs/common";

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
}
