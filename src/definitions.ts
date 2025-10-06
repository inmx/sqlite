export interface SQLitePluginPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
