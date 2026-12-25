import { ApiProperty } from "@nestjs/swagger";

export class VoterDto {
  @ApiProperty({
    description: "voter email",
    example: "jan@example.com",
  })
  email: string;

  @ApiProperty({
    description: "voter name",
    example: "Jan",
  })
  name: string;

  @ApiProperty({
    description: "voter surname",
    example: "Kowalski",
  })
  surname: string;

  @ApiProperty({
    description: "voter verification code",
    example: "123456",
    type: String,
    nullable: true,
  })
  verificationCode: string | null;
}

export class VotersListDto {
  @ApiProperty({
    description: "voters list type",
    example: "WHITELIST",
  })
  type: string;

  @ApiProperty({
    description: "voters on the list",
    type: [VoterDto],
  })
  content: readonly VoterDto[];
}

export class VotersListResponseDto {
  @ApiProperty({
    description: "voting session id",
    example: "abc123",
  })
  id: string;

  @ApiProperty({
    description: "voters list of the voting session",
    type: VotersListDto,
    nullable: true,
  })
  votersList: VotersListDto | null;

  @ApiProperty({
    description: "date of last update",
    example: "2026-12-25T11:52:57.002Z",
  })
  updatedAt: Date;
}
