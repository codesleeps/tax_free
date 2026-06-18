const { neon } = require('@neondatabase/serverless');
const sql = neon(process.env.DATABASE_URL);
(async () => {
  const r = await sql`DELETE FROM stores WHERE category = 'Duty Free'`;
  const c = await sql`SELECT COUNT(*) as c FROM stores`;
  console.log('Removed duty-free. Remaining: ' + c[0].c + ' stores');
})().catch(e => console.error(e.message));
