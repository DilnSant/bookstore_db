import { pool } from '../database/connection';

export interface RelatorioLivroDisponivel {
  id: number;
  titulo: string;
  autorNome: string;
  quantidadeDisponivel: number;
  quantidadeTotal: number;
}

export interface RelatorioLivroEmprestado {
  emprestimoId: number;
  livroTitulo: string;
  autorNome: string;
  clienteNome: string;
  dataEmprestimo: Date;
}

export interface RelatorioLivrosPorAutor {
  autorId: number;
  autorNome: string;
  nacionalidade: string;
  totalTitulos: number;
  totalExemplares: number;
}

export interface RelatorioEmprestimosPorLivro {
  livroId: number;
  titulo: string;
  autorNome: string;
  totalEmprestimos: number;
}

export interface RelatorioClienteEmprestimoAtivo {
  clienteId: number;
  clienteNome: string;
  email: string;
  emprestimosAtivos: number;
}

export class RelatorioRepository {
  /**
   * Lista livros com exemplares disponíveis para empréstimo.
   */
  public async listarLivrosDisponiveis(): Promise<RelatorioLivroDisponivel[]> {
    const query = `
      SELECT
        l.id,
        l.titulo,
        a.nome AS "autorNome",
        l.quantidade_disponivel AS "quantidadeDisponivel",
        l.quantidade_total AS "quantidadeTotal"
      FROM livros l
      INNER JOIN autores a ON a.id = l.autor_id
      WHERE l.quantidade_disponivel > 0
      ORDER BY l.titulo ASC;
    `;
    const result = await pool.query<RelatorioLivroDisponivel>(query);
    return result.rows;
  }

  /**
   * Lista todos os livros que estão atualmente emprestados (status ATIVO).
   */
  public async listarLivrosEmprestados(): Promise<RelatorioLivroEmprestado[]> {
    const query = `
      SELECT
        e.id AS "emprestimoId",
        l.titulo AS "livroTitulo",
        a.nome AS "autorNome",
        c.nome AS "clienteNome",
        e.data_emprestimo AS "dataEmprestimo"
      FROM emprestimos e
      INNER JOIN livros l ON l.id = e.livro_id
      INNER JOIN autores a ON a.id = l.autor_id
      INNER JOIN clientes c ON c.id = e.cliente_id
      WHERE e.status = 'ATIVO'
      ORDER BY e.data_emprestimo DESC;
    `;
    const result = await pool.query<RelatorioLivroEmprestado>(query);
    return result.rows;
  }

  /**
   * Agrupa e conta os livros cadastrados por autor utilizando LEFT JOIN e GROUP BY.
   */
  public async listarLivrosPorAutor(): Promise<RelatorioLivrosPorAutor[]> {
    const query = `
      SELECT
        a.id AS "autorId",
        a.nome AS "autorNome",
        a.nacionalidade,
        COUNT(l.id)::int AS "totalTitulos",
        COALESCE(SUM(l.quantidade_total), 0)::int AS "totalExemplares"
      FROM autores a
      LEFT JOIN livros l ON l.autor_id = a.id
      GROUP BY a.id, a.nome, a.nacionalidade
      ORDER BY "totalTitulos" DESC, a.nome ASC;
    `;
    const result = await pool.query<RelatorioLivrosPorAutor>(query);
    return result.rows;
  }

  /**
   * Retorna a quantidade de empréstimos por livro com LEFT JOIN, GROUP BY, ORDER BY e LIMIT.
   */
  public async listarEmprestimosPorLivro(limite = 10): Promise<RelatorioEmprestimosPorLivro[]> {
    const query = `
      SELECT
        l.id AS "livroId",
        l.titulo,
        a.nome AS "autorNome",
        COUNT(e.id)::int AS "totalEmprestimos"
      FROM livros l
      INNER JOIN autores a ON a.id = l.autor_id
      LEFT JOIN emprestimos e ON e.livro_id = l.id
      GROUP BY l.id, l.titulo, a.nome
      ORDER BY "totalEmprestimos" DESC, l.titulo ASC
      LIMIT $1;
    `;
    const result = await pool.query<RelatorioEmprestimosPorLivro>(query, [limite]);
    return result.rows;
  }

  /**
   * Lista os clientes que possuem empréstimos ativos no momento.
   */
  public async listarClientesComEmprestimosAtivos(): Promise<RelatorioClienteEmprestimoAtivo[]> {
    const query = `
      SELECT
        c.id AS "clienteId",
        c.nome AS "clienteNome",
        c.email,
        COUNT(e.id)::int AS "emprestimosAtivos"
      FROM clientes c
      INNER JOIN emprestimos e ON e.cliente_id = c.id
      WHERE e.status = 'ATIVO'
      GROUP BY c.id, c.nome, c.email
      ORDER BY "emprestimosAtivos" DESC, c.nome ASC;
    `;
    const result = await pool.query<RelatorioClienteEmprestimoAtivo>(query);
    return result.rows;
  }
}
