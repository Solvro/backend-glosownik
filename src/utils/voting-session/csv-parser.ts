import { Workbook } from "exceljs";
import type { Worksheet } from "exceljs";
import { Readable } from "node:stream";
import { InvalidVotersListError } from "./voter-types";
import type { Voter } from "./voter-types";
import { isUtf8 } from "node:buffer";

const HEADERS = ["Email", "Name", "Surname"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export async function parseVoters(file: Buffer): Promise<Voter[]> {
  if (!isUtf8(file)) {
    throw new InvalidVotersListError("File must be saved as UTF-8");
  }

  const worksheet = await readWorksheet(file);
  checkHeaders(worksheet);

  const voters = readVoters(worksheet);
  checkVoters(voters);

  return voters;
}

async function readWorksheet(file: Buffer): Promise<Worksheet> {
  const workbook = new Workbook();

  const stream = Readable.from([file]);
  try {
    return await workbook.csv.read(stream, {
      parserOptions: { delimiter: ";" },
      map: (value: string) => value.trim(),
    });
  } catch {
    throw new InvalidVotersListError("File is not a valid CSV");
  }
}

function checkHeaders(worksheet: Worksheet): void {
  const row = worksheet.getRow(1);

  for (const [index, header] of HEADERS.entries()) {
    if (row.getCell(index + 1).text !== header) {
      throw new InvalidVotersListError(
        `Column ${String(index + 1)} should be "${header}" `,
      );
    }
  }
}

function readVoters(worksheet: Worksheet): Voter[] {
  const voters: Voter[] = [];

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) {
      return;
    }

    voters.push({
      email: row.getCell(1).text.toLowerCase(),
      name: row.getCell(2).text,
      surname: row.getCell(3).text,
    });
  });

  return voters;
}

function checkVoters(voters: Voter[]): void {
  if (voters.length === 0) {
    throw new InvalidVotersListError("List does not contain records");
  }

  const emails = new Set<string>();

  for (const { email, name, surname } of voters) {
    if (name === "" || surname === "") {
      throw new InvalidVotersListError(`Missing name or surname: "${email}"`);
    }

    if (!EMAIL_PATTERN.test(email)) {
      throw new InvalidVotersListError(`Invalid email: "${email}"`);
    }

    if (emails.has(email)) {
      throw new InvalidVotersListError(`Duplicated email: "${email}"`);
    }

    emails.add(email);
  }
}
