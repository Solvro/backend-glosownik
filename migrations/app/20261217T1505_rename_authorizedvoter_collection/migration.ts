#!/usr/bin/env -S node
import {
  Migration,
  MigrationCLI,
  renameCollection,
} from "@prisma/orm-mongo/migration";

import type { Contract as End } from "../../snapshots/5f4c1672757bb5ae77de2cf16227e70c96b5bc4688499c5f543e9e8762be5d14/contract";
import endContract from "../../snapshots/5f4c1672757bb5ae77de2cf16227e70c96b5bc4688499c5f543e9e8762be5d14/contract.json" with { type: "json" };
import type { Contract as Start } from "../../snapshots/692bea27ededdf252cc5b313a592cbf138f1c587a31d98ab029d6818029fba8e/contract";
import startContract from "../../snapshots/692bea27ededdf252cc5b313a592cbf138f1c587a31d98ab029d6818029fba8e/contract.json" with { type: "json" };

class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [renameCollection("AuthorizedVoter", "authorized_voter")];
  }
}

export default M;
MigrationCLI.run(import.meta.url, M);
