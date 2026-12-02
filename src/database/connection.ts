import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const dbPort = Number(process.env.DB_PORT) || 5432;

export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: dbPort,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bookstore_db',
});

/**
 * Testa a conexão com o banco de dados PostgreSQL executando uma consulta simples.
 */
export async function testarConexao(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('SELECT 1');
  } finally {
    client.release();
  }
}

/**
 * Encerra o pool de conexões com o banco de dados.
 */
export async function encerrarConexao(): Promise<void> {
  await pool.end();
}
