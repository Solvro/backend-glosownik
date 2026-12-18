import { ApiProperty } from "@nestjs/swagger";

export class CreateVotingSessionResponseDto {
  @ApiProperty({
    description: "Created Voting Session Id",
    example: "3f2b1c9e-8a4d-4e2f-9b1a-7c6d5e4f3a2b",
  })
  id!: string;
}
