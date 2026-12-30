import { IsNotEmpty } from "class-validator";

export class UpdateMetaDto {
  @IsNotEmpty()
  name!: string;

  @IsNotEmpty()
  description!: string;
}
