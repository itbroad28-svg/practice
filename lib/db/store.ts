import fs from "node:fs";
import path from "node:path";
import { createSeedDatabase } from "./seed";
import type { Database } from "./types";

const DB_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DB_DIR, "db.json");

declare global {
  var __autocommerceDb__: Database | undefined;
}

function ensureDir() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
}

function readFromDisk(): Database | null {
  if (!fs.existsSync(DB_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8")) as Database;
  } catch {
    return null;
  }
}

function writeToDisk(db: Database) {
  ensureDir();
  const tmp = `${DB_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmp, DB_PATH);
}

function load(): Database {
  if (globalThis.__autocommerceDb__) return globalThis.__autocommerceDb__;
  const fromDisk = readFromDisk();
  const db = fromDisk ?? createSeedDatabase();
  globalThis.__autocommerceDb__ = db;
  if (!fromDisk) writeToDisk(db);
  return db;
}

/** Returns the live in-memory database. Mutate it directly, then call `persist()`. */
export function getDb(): Database {
  return load();
}

export function persist() {
  if (globalThis.__autocommerceDb__) writeToDisk(globalThis.__autocommerceDb__);
}

/** Run a mutation against the database and persist the result to disk. */
export function withDb<T>(fn: (db: Database) => T): T {
  const db = load();
  const result = fn(db);
  persist();
  return result;
}

export function resetDb() {
  const fresh = createSeedDatabase();
  globalThis.__autocommerceDb__ = fresh;
  writeToDisk(fresh);
  return fresh;
}

export function genId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}
