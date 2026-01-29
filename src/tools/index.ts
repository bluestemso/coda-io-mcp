/**
 * Tool registration - combines all tool modules
 */

import { accountTools } from './account.js';
import { docsTools } from './docs.js';
import { pagesTools } from './pages.js';
import { tablesTools } from './tables.js';
import { columnsTools } from './columns.js';
import { rowsTools } from './rows.js';
import { formulasTools } from './formulas.js';
import { controlsTools } from './controls.js';
import { permissionsTools } from './permissions.js';
import { publishingTools } from './publishing.js';
import { foldersTools } from './folders.js';
import { domainsTools } from './domains.js';
import { mutationsTools } from './mutations.js';

export const allTools = {
  ...accountTools,
  ...docsTools,
  ...pagesTools,
  ...tablesTools,
  ...columnsTools,
  ...rowsTools,
  ...formulasTools,
  ...controlsTools,
  ...permissionsTools,
  ...publishingTools,
  ...foldersTools,
  ...domainsTools,
  ...mutationsTools,
};
