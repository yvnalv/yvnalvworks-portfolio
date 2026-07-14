import * as migration_20260714_165311_initial from './20260714_165311_initial';

export const migrations = [
  {
    up: migration_20260714_165311_initial.up,
    down: migration_20260714_165311_initial.down,
    name: '20260714_165311_initial'
  },
];
