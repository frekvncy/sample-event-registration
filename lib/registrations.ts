/**
 * Registration storage: a JSON file at data/registrations.json (gitignored).
 *
 * This works for local runs and single-server hosting. Serverless hosts have
 * no lasting disk, so for those, swap these two functions for a database.
 * Only the server imports this module.
 */
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export type Registration = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  ticket: string;
  guests: number;
  notes: string;
};

export type NewRegistration = Omit<Registration, "id" | "createdAt">;

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "registrations.json");

// Writes run one at a time so two quick sign-ups can't both take the last seat.
let queue: Promise<unknown> = Promise.resolve();
function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn);
  queue = run.catch(() => {});
  return run;
}

async function readAll(): Promise<Registration[]> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as Registration[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function writeAll(list: Registration[]) {
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
  await rename(tmp, FILE);
}

const seatsOf = (list: Registration[]) => list.reduce((n, r) => n + 1 + r.guests, 0);

export async function getSeatsTaken() {
  return seatsOf(await readAll());
}

export type AddResult =
  | { ok: true; registration: Registration }
  | { ok: false; reason: "duplicate" | "full"; seatsLeft: number };

export function addRegistration(input: NewRegistration, capacity: number): Promise<AddResult> {
  return serialize(async () => {
    const list = await readAll();
    const seatsLeft = capacity - seatsOf(list);

    if (list.some((r) => r.email === input.email)) {
      return { ok: false, reason: "duplicate", seatsLeft };
    }
    if (1 + input.guests > seatsLeft) {
      return { ok: false, reason: "full", seatsLeft };
    }

    const registration: Registration = {
      id: randomUUID().slice(0, 8).toUpperCase(),
      createdAt: new Date().toISOString(),
      ...input,
    };
    await writeAll([...list, registration]);
    return { ok: true, registration };
  });
}
