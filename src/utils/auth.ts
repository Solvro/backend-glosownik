//import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { prisma8Adapter } from "better-auth-adapter-prisma8";
import { testUtils } from "better-auth/plugins";

import { getOrigins } from "./get-origins";
import { database } from "./prisma";

export const auth = betterAuth({
  basePath: "/api/v1/auth",
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: getOrigins(),
  database: prisma8Adapter(database, {
    provider: "mongodb",
    transaction: false,
  }),
  // database: prismaAdapter(prisma, {
  //   provider: "mongodb",
  // }),
  user: {
    modelName: "admin",
    additionalFields: {
      name: {
        type: "string",
        required: false,
      },
      surname: {
        type: "string",
        required: false,
      },
    },
  },
  plugins: [
    ...((process.env.BETTER_AUTH_URL?.includes("localhost") ?? false)
      ? [testUtils()]
      : []),
  ],
});
