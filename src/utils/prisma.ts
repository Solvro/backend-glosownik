// import "dotenv/config";
// import { PrismaClient } from "../generated/prisma/client";
// export const prisma = new PrismaClient();
import mongo from "@prisma/orm-mongo/runtime";
import { contractFromJson } from "@prisma/orm-mongo/static";
import "dotenv/config";

import type { Contract } from "../generated/prisma/contract.d.ts";
import contractJson from "../generated/prisma/contract.json";

export const contract = contractFromJson<Contract>(contractJson);

export const database = mongo({
  contract,
  url: process.env.DATABASE_URL,
});
