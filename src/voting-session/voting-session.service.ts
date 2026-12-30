import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UpdateMetaDto } from "./dto/update-meta.dto";
import { VotingSessionMetaResponseDto } from "./dto/response-meta.dto";

@Injectable()
export class VotingSessionService {
  constructor(private readonly prismaService: PrismaService) {}

  createVotingSession(): string {
    return "temp";
  }

  async getMetaService(id: string): Promise<VotingSessionMetaResponseDto> {
    const session = await this.prismaService.database.orm.voting_session
      .where({ id })
      .select("id", "name", "description", "adminId")
      .first();

    if (!session) {
      throw new NotFoundException(`Voting session with not found. id: ${id}`);
    }

    const admin = await this.prismaService.database.orm.admin
      .where({ id: session.adminId })
      .select("id", "name", "surname")
      .first();

    if (!admin) {
      throw new NotFoundException(
        `Admin with not found. id: ${session.adminId}`,
      );
    }

    const { adminId, ...sessionMetaData } = session;

    return { ...sessionMetaData, admin: admin };
  }

  updateMetaService(id: string, updateMetaDto: UpdateMetaDto) {
    return this.prismaService.database.orm.admin.all();
  }
}
