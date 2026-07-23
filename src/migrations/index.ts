import * as migration_20260714_165311_initial from './20260714_165311_initial';
import * as migration_20260715_151213_projects_articles from './20260715_151213_projects_articles';
import * as migration_20260717_151137_services from './20260717_151137_services';
import * as migration_20260717_154401_site_settings from './20260717_154401_site_settings';
import * as migration_20260723_084320_resume from './20260723_084320_resume';
import * as migration_20260723_091603_site_page_copy from './20260723_091603_site_page_copy';

export const migrations = [
  {
    up: migration_20260714_165311_initial.up,
    down: migration_20260714_165311_initial.down,
    name: '20260714_165311_initial',
  },
  {
    up: migration_20260715_151213_projects_articles.up,
    down: migration_20260715_151213_projects_articles.down,
    name: '20260715_151213_projects_articles',
  },
  {
    up: migration_20260717_151137_services.up,
    down: migration_20260717_151137_services.down,
    name: '20260717_151137_services',
  },
  {
    up: migration_20260717_154401_site_settings.up,
    down: migration_20260717_154401_site_settings.down,
    name: '20260717_154401_site_settings',
  },
  {
    up: migration_20260723_084320_resume.up,
    down: migration_20260723_084320_resume.down,
    name: '20260723_084320_resume',
  },
  {
    up: migration_20260723_091603_site_page_copy.up,
    down: migration_20260723_091603_site_page_copy.down,
    name: '20260723_091603_site_page_copy'
  },
];
