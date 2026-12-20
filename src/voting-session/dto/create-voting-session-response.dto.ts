import { ApiProperty } from "@nestjs/swagger";

export class CreateVotingSessionResponseDto {
  @ApiProperty({ example: "3f1c2a9e-7b4d-4c1e-9a2f-5d6e7f8a9b0c" })
  votingId: string;
}
