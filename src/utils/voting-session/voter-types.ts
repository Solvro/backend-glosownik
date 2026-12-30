export interface Voter {
  email: string;
  name: string;
  surname: string;
}

export class InvalidVotersListError extends Error {}
