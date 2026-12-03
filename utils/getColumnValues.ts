export function getColumnValues<
  T extends Record<string, unknown>,
  K extends keyof T
>(rows: T[], columnName: K): T[K][] {
  return rows.map((row) => row[columnName]);
}
