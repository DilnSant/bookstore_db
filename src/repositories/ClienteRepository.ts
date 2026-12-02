import { pool } from '../database/connection';
import { Cliente, ICliente } from '../models/Cliente';

interface ClienteRow {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  criado_em: Date;
}

function mapearCliente(row: ClienteRow): Cliente {
  return new Cliente({
    id: row.id,
    nome: row.nome,
    email: row.email,
    telefone: row.telefone,
    criadoEm: row.criado_em,
  });
}

export class ClienteRepository {
  /**
   * Insere um novo cliente no banco de dados.
   */
  public async criar(dados: ICliente): Promise<Cliente> {
    const query = `
      INSERT INTO clientes (nome, email, telefone)
      VALUES ($1, $2, $3)
      RETURNING id, nome, email, telefone, criado_em;
    `;
    const result = await pool.query<ClienteRow>(query, [dados.nome, dados.email, dados.telefone]);
    return mapearCliente(result.rows[0]);
  }

  /**
   * Lista todos os clientes ordenados por nome.
   */
  public async listarTodos(): Promise<Cliente[]> {
    const query = `
      SELECT id, nome, email, telefone, criado_em
      FROM clientes
      ORDER BY nome ASC;
    `;
    const result = await pool.query<ClienteRow>(query);
    return result.rows.map(mapearCliente);
  }

  /**
   * Busca um cliente pelo seu ID.
   */
  public async buscarPorId(id: number): Promise<Cliente | null> {
    const query = `
      SELECT id, nome, email, telefone, criado_em
      FROM clientes
      WHERE id = $1;
    `;
    const result = await pool.query<ClienteRow>(query, [id]);
    return result.rows[0] ? mapearCliente(result.rows[0]) : null;
  }

  /**
   * Busca um cliente pelo seu e-mail.
   */
  public async buscarPorEmail(email: string): Promise<Cliente | null> {
    const query = `
      SELECT id, nome, email, telefone, criado_em
      FROM clientes
      WHERE LOWER(email) = LOWER($1);
    `;
    const result = await pool.query<ClienteRow>(query, [email]);
    return result.rows[0] ? mapearCliente(result.rows[0]) : null;
  }

  /**
   * Atualiza os dados de um cliente existente.
   */
  public async atualizar(id: number, dados: ICliente): Promise<Cliente | null> {
    const query = `
      UPDATE clientes
      SET nome = $1, email = $2, telefone = $3
      WHERE id = $4
      RETURNING id, nome, email, telefone, criado_em;
    `;
    const result = await pool.query<ClienteRow>(query, [
      dados.nome,
      dados.email,
      dados.telefone,
      id,
    ]);
    return result.rows[0] ? mapearCliente(result.rows[0]) : null;
  }

  /**
   * Exclui um cliente pelo ID.
   */
  public async excluir(id: number): Promise<boolean> {
    const query = `
      DELETE FROM clientes
      WHERE id = $1;
    `;
    const result = await pool.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }

  /**
   * Conta quantos empréstimos vinculados ao cliente existem.
   */
  public async contarEmprestimosPorCliente(clienteId: number): Promise<number> {
    const query = `
      SELECT COUNT(*)::int AS total
      FROM emprestimos
      WHERE cliente_id = $1;
    `;
    const result = await pool.query<{ total: number }>(query, [clienteId]);
    return result.rows[0]?.total ?? 0;
  }
}
