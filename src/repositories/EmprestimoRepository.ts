import { pool } from '../database/connection';
import { Emprestimo, IEmprestimoDetalhado, StatusEmprestimo } from '../models/Emprestimo';

interface EmprestimoRow {
  id: number;
  livro_id: number;
  cliente_id: number;
  data_emprestimo: Date;
  data_devolucao: Date | null;
  status: StatusEmprestimo;
}

interface EmprestimoDetalhadoRow extends EmprestimoRow {
  livro_titulo: string;
  cliente_nome: string;
  cliente_email: string;
}

function mapearEmprestimo(row: EmprestimoRow): Emprestimo {
  return new Emprestimo({
    id: row.id,
    livroId: row.livro_id,
    clienteId: row.cliente_id,
    dataEmprestimo: row.data_emprestimo,
    dataDevolucao: row.data_devolucao,
    status: row.status,
  });
}

function mapearEmprestimoDetalhado(row: EmprestimoDetalhadoRow): IEmprestimoDetalhado {
  return {
    id: row.id,
    livroId: row.livro_id,
    clienteId: row.cliente_id,
    dataEmprestimo: row.data_emprestimo,
    dataDevolucao: row.data_devolucao,
    status: row.status,
    livroTitulo: row.livro_titulo,
    clienteNome: row.cliente_nome,
    clienteEmail: row.cliente_email,
  };
}

export class EmprestimoRepository {
  /**
   * Registra um novo empréstimo e decrementa a quantidade disponível do livro em transação.
   */
  public async criar(livroId: number, clienteId: number): Promise<Emprestimo> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const updateLivro = `
        UPDATE livros
        SET quantidade_disponivel = quantidade_disponivel - 1
        WHERE id = $1 AND quantidade_disponivel > 0
        RETURNING id;
      `;
      const livroAtualizado = await client.query<{ id: number }>(updateLivro, [livroId]);
      if (livroAtualizado.rowCount === 0) {
        throw new Error('Livro sem exemplares disponíveis para empréstimo.');
      }

      const insertEmprestimo = `
        INSERT INTO emprestimos (livro_id, cliente_id, status)
        VALUES ($1, $2, 'ATIVO')
        RETURNING id, livro_id, cliente_id, data_emprestimo, data_devolucao, status;
      `;
      const result = await client.query<EmprestimoRow>(insertEmprestimo, [livroId, clienteId]);

      await client.query('COMMIT');
      return mapearEmprestimo(result.rows[0]);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Lista todos os empréstimos com dados de livro e cliente via INNER JOIN.
   */
  public async listarTodos(apenasAtivos = false): Promise<IEmprestimoDetalhado[]> {
    const filtro = apenasAtivos ? "WHERE e.status = 'ATIVO'" : '';
    const query = `
      SELECT
        e.id,
        e.livro_id,
        e.cliente_id,
        e.data_emprestimo,
        e.data_devolucao,
        e.status,
        l.titulo AS livro_titulo,
        c.nome AS cliente_nome,
        c.email AS cliente_email
      FROM emprestimos e
      INNER JOIN livros l ON l.id = e.livro_id
      INNER JOIN clientes c ON c.id = e.cliente_id
      ${filtro}
      ORDER BY e.data_emprestimo DESC;
    `;
    const result = await pool.query<EmprestimoDetalhadoRow>(query);
    return result.rows.map(mapearEmprestimoDetalhado);
  }

  /**
   * Busca um empréstimo pelo seu ID.
   */
  public async buscarPorId(id: number): Promise<Emprestimo | null> {
    const query = `
      SELECT id, livro_id, cliente_id, data_emprestimo, data_devolucao, status
      FROM emprestimos
      WHERE id = $1;
    `;
    const result = await pool.query<EmprestimoRow>(query, [id]);
    return result.rows[0] ? mapearEmprestimo(result.rows[0]) : null;
  }

  /**
   * Registra a devolução de um empréstimo ativo e incrementa a disponibilidade do livro em transação.
   */
  public async registrarDevolucao(id: number): Promise<Emprestimo | null> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const updateEmprestimo = `
        UPDATE emprestimos
        SET status = 'DEVOLVIDO', data_devolucao = CURRENT_TIMESTAMP
        WHERE id = $1 AND status = 'ATIVO'
        RETURNING id, livro_id, cliente_id, data_emprestimo, data_devolucao, status;
      `;
      const empResult = await client.query<EmprestimoRow>(updateEmprestimo, [id]);
      if (!empResult.rows[0]) {
        await client.query('ROLLBACK');
        return null;
      }

      const updateLivro = `
        UPDATE livros
        SET quantidade_disponivel = quantidade_disponivel + 1
        WHERE id = $1;
      `;
      await client.query(updateLivro, [empResult.rows[0].livro_id]);

      await client.query('COMMIT');
      return mapearEmprestimo(empResult.rows[0]);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Exclui um registro de empréstimo já devolvido.
   */
  public async excluir(id: number): Promise<boolean> {
    const query = `
      DELETE FROM emprestimos
      WHERE id = $1;
    `;
    const result = await pool.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
