import 'dotenv/config';
import { DataSource } from 'typeorm';
import { getBaseDbOptions } from '../config/database.config';

export const AppDataSource = new DataSource({
  ...getBaseDbOptions(),
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  migrationsTableName: 'migrations',
});
