import * as migration_20260714_165311_initial from './20260714_165311_initial';
import * as migration_20260715_151213_projects_articles from './20260715_151213_projects_articles';

export const migrations = [
  {
    up: migration_20260714_165311_initial.up,
    down: migration_20260714_165311_initial.down,
    name: '20260714_165311_initial',
  },
  {
    up: migration_20260715_151213_projects_articles.up,
    down: migration_20260715_151213_projects_articles.down,
    name: '20260715_151213_projects_articles'
  },
];
