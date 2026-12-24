import fs from 'node:fs/promises';
import path from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

export interface LocalStoreQueryResult<Row = Record<string, unknown>> {
  rows: Row[];
  rowCount: number;
}

export class LocalStoreConnection {
  private readonly database: DatabaseSync;

  constructor(filePath: string) {
    this.database = new DatabaseSync(filePath);
    this.database.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;');
  }

  query<Row = Record<string, unknown>>(
    sql: string,
    params: SQLInputValue[] = []
  ): LocalStoreQueryResult<Row> {
    const statement = this.database.prepare(sql);
    const namedParams = Object.fromEntries(
      params.map((value, index) => [`$${index + 1}`, value])
    );
    const usesNumberedParameters = /\$\d+/.test(sql);
    if (/^\s*(SELECT|WITH|PRAGMA)\b/i.test(sql) || /\bRETURNING\b/i.test(sql)) {
      const rows = (
        usesNumberedParameters ? statement.all(namedParams) : statement.all(...params)
      ) as Row[];
      return { rows, rowCount: rows.length };
    }

    const result = usesNumberedParameters
      ? statement.run(namedParams)
      : statement.run(...params);
    return { rows: [], rowCount: Number(result.changes) };
  }

  exec(sql: string): void {
    this.database.exec(sql);
  }

  close(): void {
    this.database.close();
  }
}

export async function initializeLocalStore(
  filePath: string,
  schemaPath: string
): Promise<LocalStoreConnection> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const connection = new LocalStoreConnection(filePath);
  try {
    connection.exec('BEGIN IMMEDIATE');
    connection.exec(await fs.readFile(schemaPath, 'utf8'));
    connection.exec('COMMIT');
    return connection;
  } catch (error) {
    try {
      connection.exec('ROLLBACK');
    } catch {
      // The transaction may already have rolled back after a connection error.
    }
    connection.close();
    throw error;
  }
}

export function openLocalStoreConnection(filePath: string): LocalStoreConnection {
  return new LocalStoreConnection(filePath);
}
