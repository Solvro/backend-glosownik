import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { testUtils } from "better-auth/plugins";

import { prisma } from "./prisma";

export const auth = betterAuth({
  basePath: "api/v1/path",
  emailAndPassword: {
    enabled: true,
  },
  database: prismaAdapter(prisma, {
    provider: "mongodb",
  }),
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
