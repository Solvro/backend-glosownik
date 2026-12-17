#!/usr/bin/env -S node
import {
  Migration,
  MigrationCLI,
  createCollection,
  createIndex,
} from "@prisma/orm-mongo/migration";

import type { Contract as End } from "../../snapshots/692bea27ededdf252cc5b313a592cbf138f1c587a31d98ab029d6818029fba8e/contract";
import endContract from "../../snapshots/692bea27ededdf252cc5b313a592cbf138f1c587a31d98ab029d6818029fba8e/contract.json" with { type: "json" };

class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      createCollection("AuthorizedVoter", {
        validator: {
          $jsonSchema: {
            additionalProperties: false,
            bsonType: "object",
            properties: {
              _id: { bsonType: "string" },
              hasResponded: { bsonType: "bool" },
              isAddedManually: { bsonType: "bool" },
              isPresent: { bsonType: "bool" },
              name: { bsonType: "string" },
              respondedQuestionIDs: {
                bsonType: "array",
                items: { bsonType: "string" },
              },
              surname: { bsonType: "string" },
              votingSessionId: { bsonType: "string" },
            },
            required: [
              "_id",
              "hasResponded",
              "isAddedManually",
              "isPresent",
              "name",
              "respondedQuestionIDs",
              "surname",
              "votingSessionId",
            ],
          },
        },
        validationLevel: "strict",
        validationAction: "error",
      }),
      createCollection("account", {
        validator: {
          $jsonSchema: {
            additionalProperties: false,
            bsonType: "object",
            properties: {
              _id: { bsonType: "string" },
              accessToken: { bsonType: ["null", "string"] },
              accessTokenExpiresAt: { bsonType: ["null", "date"] },
              accountId: { bsonType: "string" },
              createdAt: { bsonType: "date" },
              idToken: { bsonType: ["null", "string"] },
              password: { bsonType: ["null", "string"] },
              providerId: { bsonType: "string" },
              refreshToken: { bsonType: ["null", "string"] },
              refreshTokenExpiresAt: { bsonType: ["null", "date"] },
              scope: { bsonType: ["null", "string"] },
              updatedAt: { bsonType: "date" },
              userId: { bsonType: "string" },
            },
            required: [
              "_id",
              "accountId",
              "createdAt",
              "providerId",
              "updatedAt",
              "userId",
            ],
          },
        },
        validationLevel: "strict",
        validationAction: "error",
      }),
      createCollection("admin", {
        validator: {
          $jsonSchema: {
            additionalProperties: false,
            bsonType: "object",
            properties: {
              _id: { bsonType: "string" },
              createdAt: { bsonType: "date" },
              email: { bsonType: "string" },
              emailVerified: { bsonType: "bool" },
              image: { bsonType: ["null", "string"] },
              name: { bsonType: ["null", "string"] },
              surname: { bsonType: ["null", "string"] },
              updatedAt: { bsonType: "date" },
            },
            required: [
              "_id",
              "createdAt",
              "email",
              "emailVerified",
              "updatedAt",
            ],
          },
        },
        validationLevel: "strict",
        validationAction: "error",
      }),
      createCollection("session", {
        validator: {
          $jsonSchema: {
            additionalProperties: false,
            bsonType: "object",
            properties: {
              _id: { bsonType: "string" },
              createdAt: { bsonType: "date" },
              expiresAt: { bsonType: "date" },
              ipAddress: { bsonType: ["null", "string"] },
              token: { bsonType: "string" },
              updatedAt: { bsonType: "date" },
              userAgent: { bsonType: ["null", "string"] },
              userId: { bsonType: "string" },
            },
            required: [
              "_id",
              "createdAt",
              "expiresAt",
              "token",
              "updatedAt",
              "userId",
            ],
          },
        },
        validationLevel: "strict",
        validationAction: "error",
      }),
      createCollection("verification", {
        validator: {
          $jsonSchema: {
            additionalProperties: false,
            bsonType: "object",
            properties: {
              _id: { bsonType: "string" },
              createdAt: { bsonType: "date" },
              expiresAt: { bsonType: "date" },
              identifier: { bsonType: "string" },
              updatedAt: { bsonType: "date" },
              value: { bsonType: "string" },
            },
            required: [
              "_id",
              "createdAt",
              "expiresAt",
              "identifier",
              "updatedAt",
              "value",
            ],
          },
        },
        validationLevel: "strict",
        validationAction: "error",
      }),
      createCollection("voting_session", {
        validator: {
          $jsonSchema: {
            additionalProperties: false,
            bsonType: "object",
            properties: {
              _id: { bsonType: "string" },
              activeQuestionNumber: { bsonType: ["null", "long"] },
              adminId: { bsonType: "string" },
              createdAt: { bsonType: "date" },
              description: { bsonType: ["null", "string"] },
              endTime: { bsonType: "date" },
              name: { bsonType: "string" },
              referenceLink: { bsonType: ["null", "string"] },
              startTime: { bsonType: "date" },
              status: {
                bsonType: "string",
                enum: ["ACTIVE", "SCHEDULED", "ARCHIVED"],
              },
              updatedAt: { bsonType: "date" },
              votersList: {
                oneOf: [
                  { bsonType: "null" },
                  {
                    additionalProperties: false,
                    bsonType: "object",
                    properties: {
                      content: {
                        bsonType: "array",
                        items: {
                          additionalProperties: false,
                          bsonType: "object",
                          properties: {
                            email: { bsonType: "string" },
                            name: { bsonType: "string" },
                            surname: { bsonType: "string" },
                            verificationCode: { bsonType: ["null", "string"] },
                          },
                          required: ["email", "name", "surname"],
                        },
                      },
                      type: { bsonType: "string", enum: ["WHITELIST"] },
                    },
                    required: ["content", "type"],
                  },
                ],
              },
            },
            required: [
              "_id",
              "adminId",
              "createdAt",
              "endTime",
              "name",
              "startTime",
              "status",
              "updatedAt",
            ],
          },
        },
        validationLevel: "strict",
        validationAction: "error",
      }),
      createIndex("account", [{ direction: 1, field: "userId" }], {
        name: "userId_1",
      }),
      createIndex("admin", [{ direction: 1, field: "email" }], {
        name: "email_1",
        unique: true,
      }),
      createIndex("session", [{ direction: 1, field: "token" }], {
        name: "token_1",
        unique: true,
      }),
      createIndex("session", [{ direction: 1, field: "userId" }], {
        name: "userId_1",
      }),
      createIndex("verification", [{ direction: 1, field: "identifier" }], {
        name: "identifier_1",
      }),
    ];
  }
}

export default M;
MigrationCLI.run(import.meta.url, M);
