import pgPromise from 'pg-promise';
import dotenv from 'dotenv'


dotenv.config({path: './.env'});
const pg = pgPromise({
  capSQL: true,
});

export const db = pg(process.env.DATABASE_URL!);

export async function closeDatabase(): Promise<void> {
  await pg.end();
}
