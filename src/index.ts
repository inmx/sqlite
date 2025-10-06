import { registerPlugin } from '@capacitor/core';

import type { SQLitePluginPlugin } from './definitions';

const SQLitePlugin = registerPlugin<SQLitePluginPlugin>('SQLitePlugin', {
  web: () => import('./web').then((m) => new m.SQLitePluginWeb()),
});

export * from './definitions';
export { SQLitePlugin };
