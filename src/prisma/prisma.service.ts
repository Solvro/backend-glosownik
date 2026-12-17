import "dotenv/config";
import { database } from "src/utils/prisma";

import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaService {
  readonly database = database;
}
