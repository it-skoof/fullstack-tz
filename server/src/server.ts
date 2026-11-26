import { buildApp } from './app';
import { closeDatabase, db } from './db';


console.log('hello. im starting...')
async function start(): Promise<void> {
  const app = buildApp();

  try {
    const connection = await db.connect();
    connection.done();
    console.log('БД подключена');

    await app.listen({ port: 5000, host: '0.0.0.0' });
    console.log(`Сервер запущен на http://localhost:5000`);


  } 
  catch (error) {
    const err = error as Error;
    app.log.info(err);
    await closeDatabase();
    process.exit(1);
  }

}

start();
