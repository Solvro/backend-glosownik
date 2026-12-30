import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class VotingSessionAdminDto {
  @ApiProperty({
    description: "Admin id",
    example: "admin-uuid",
  })
  id!: string;
  @ApiPropertyOptional({
    description: "Admin name",
    example: "Janusz",
  })
  name?: string | null;
  @ApiPropertyOptional({
    description: "Admin surname",
    example: "Sąsiad",
  })
  surname?: string | null;
}

export class VotingSessionMetaResponseDto {
  @ApiProperty({
    description: "Voting session id",
    example: "session-uuid",
  })
  id!: string;
  @ApiProperty({
    description: "Voting session name",
    example: "Walne",
  })
  name!: string;
  @ApiPropertyOptional({
    description: "Voting session description",
    example: "Opis sesji",
  })
  description?: string | null;
  @ApiProperty({
    description: "Voting session creation date",
    example: "2016-01-01T00:00:00.000Z",
  })
  createdAt!: Date;
  @ApiProperty({
    description: "Voting session last update date",
    example: "2016-01-01T00:00:00.000Z",
  })
  updatedAt!: Date;
  @ApiProperty({
    enum: ["ACTIVE", "SCHEDULED", "ARCHIVED"],
    example: "ACTIVE",
  })
  status!: "ACTIVE" | "SCHEDULED" | "ARCHIVED";
  @ApiProperty({
    description: "Voting session admin",
    type: VotingSessionAdminDto,
  })
  admin!: VotingSessionAdminDto;
}
