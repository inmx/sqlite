import { WebPlugin } from '@capacitor/core';

import type { SQLitePluginPlugin } from './definitions';

export class SQLitePluginWeb extends WebPlugin implements SQLitePluginPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
