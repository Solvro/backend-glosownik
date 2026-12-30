import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UpdateMetaDto } from "./dto/update-meta.dto";
import { VotingSessionMetaResponseDto } from "./dto/response-meta.dto";
import { UserSession } from "@thallesp/nestjs-better-auth";

@Injectable()
export class VotingSessionService {
  constructor(private readonly prismaService: PrismaService) {}

  createVotingSession(): string {
    return "temp";
  }

  async getMetaService(id: string): Promise<VotingSessionMetaResponseDto> {
    const session = await this.prismaService.database.orm.voting_session
      .where({ id })
      .select(
        "id",
        "name",
        "description",
        "adminId",
        "status",
        "createdAt",
        "updatedAt",
      )
      .first();

    if (session == null) {
      throw new NotFoundException(`Voting session with not found. id: ${id}`);
    }

    const admin = await this.prismaService.database.orm.admin
      .where({ id: session.adminId })
      .select("id", "name", "surname")
      .first();

    if (admin == null) {
      throw new NotFoundException(
        `Admin with not found. id: ${session.adminId}`,
      );
    }

    const { adminId, ...sessionMetadata } = session;

    return { ...sessionMetadata, admin };
  }

  async updateMetaService(
    id: string,
    updateMetaDto: UpdateMetaDto,
    session: UserSession,
  ) {
    const sessionResult = await this.prismaService.database.orm.voting_session
      .where({ id })
      .select()
      .first();

    if (sessionResult == null) {
      throw new NotFoundException(`No votings session with ${id} found in db`);
    }

    if (sessionResult.adminId !== session.user.id) {
      throw new ForbiddenException(
        `User ${session.user.id} not allowed to change data of voting ${id}`,
      );
    }

    const updated = await this.prismaService.database.orm.voting_session
      .where({ id })
      .update({
        name: updateMetaDto.name,
        description: updateMetaDto.description,
      });

    return updated;
  }
}
