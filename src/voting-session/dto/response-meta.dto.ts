export class VotingSessionAdminDto {
  id!: string;
  name!: string | null;
  surname!: string | null;
}

export class VotingSessionMetaResponseDto {
  id!: string;
  name!: string;
  description!: string | null;
  admin!: VotingSessionAdminDto;
}
