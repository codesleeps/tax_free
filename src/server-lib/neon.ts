import { neon } from "@neondatabase/serverless";

let _sql: ReturnType<typeof neon>;

function getSQL() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set");
    }
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}

export async function sql(query: string, params?: any[]): Promise<Record<string, any>[]> {
  const db = getSQL();
  const rows = await db(query, params);
  return rows as Record<string, any>[];
}
