import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateMetaDto {
  @IsString()
  @ApiProperty({
    description: "Name of the voting session",
    example: "Walne",
  })
  name!: string;

  @IsString()
  @ApiProperty({
    description: "Description of the voting session",
    example: "Opis sesji",
  })
  description!: string;
}
