import { createDatabase } from './database';
import { createRepositories } from './repositories';
import { seedOnCreate } from './seed';

const db = createDatabase();
seedOnCreate(db);

export const repositories = createRepositories(db);

export type { Database } from './database';
export type { Entity, NewEntity } from './repository';
