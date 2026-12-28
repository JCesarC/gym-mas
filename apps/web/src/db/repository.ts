import type { Table } from 'dexie';

export interface Entity {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export type NewEntity<T extends Entity> = Omit<T, keyof Entity>;

export function createRepository<T extends Entity>(
  table: Table<T, string>,
  schema: { parse(value: unknown): T },
): {
  get(id: string): Promise<T | undefined>;
  create(input: NewEntity<T>): Promise<T>;
  update(id: string, changes: Partial<NewEntity<T>>): Promise<T>;
  remove(id: string): Promise<void>;
} {
  const isAlive = (row: T | undefined): row is T =>
    row !== undefined && row.deletedAt === null;

  return {
    async get(id) {
      const row = await table.get(id);
      return isAlive(row) ? row : undefined;
    },

    async create(input) {
      const now = new Date().toISOString();
      const row = schema.parse({
        ...input,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      });
      await table.add(row);
      return row;
    },

    async update(id, changes) {
      return table.db.transaction('rw', table.name, async () => {
        const existing = await table.get(id);
        if (!isAlive(existing)) {
          throw new Error(`${table.name} row ${id} is missing or deleted`);
        }
        const row = schema.parse({
          ...existing,
          ...changes,
          id: existing.id,
          createdAt: existing.createdAt,
          updatedAt: new Date().toISOString(),
        });
        await table.put(row);
        return row;
      });
    },

    async remove(id) {
      await table.db.transaction('rw', table.name, async () => {
        const existing = await table.get(id);
        if (!isAlive(existing)) {
          throw new Error(`${table.name} row ${id} is missing or deleted`);
        }
        const now = new Date().toISOString();
        await table.put({ ...existing, deletedAt: now, updatedAt: now });
      });
    },
  };
}
