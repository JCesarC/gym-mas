import { createDatabase } from './database';
import { createRepositories } from './repositories';

export const repositories = createRepositories(createDatabase());

export type { Database } from './database';
export type { Entity, NewEntity } from './repository';
