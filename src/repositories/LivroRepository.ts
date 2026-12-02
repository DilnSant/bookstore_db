import { pool } from '../database/connection';
import { ILivro, ILivroDetalhado, Livro } from '../models/Livro';

interface LivroRow {
  id: number;
  titulo: string;
  ano_publicacao: number;
  quantidade_total: number;
  quantidade_disponivel: number;
  autor_id: number;
  criado_em: Date;
}

interface LivroDetalhadoRow extends LivroRow {
  autor_nome: string;
}

function mapearLivro(row: LivroRow): Livro {
  return new Livro({
    id: row.id,
    titulo: row.titulo,
    anoPublicacao: row.ano_publicacao,
    quantidadeTotal: row.quantidade_total,
    quantidadeDisponivel: row.quantidade_disponivel,
    autorId: row.autor_id,
    criadoEm: row.criado_em,
  });
}

function mapearLivroDetalhado(row: LivroDetalhadoRow): ILivroDetalhado {
  return {
    id: row.id,
    titulo: row.titulo,
    anoPublicacao: row.ano_publicacao,
    quantidadeTotal: row.quantidade_total,
    quantidadeDisponivel: row.quantidade_disponivel,
    autorId: row.autor_id,
    autorNome: row.autor_nome,
    criadoEm: row.criado_em,
  };
}

export class LivroRepository {
  /**
   * Insere um novo livro no banco de dados.
   */
  public async criar(dados: ILivro): Promise<Livro> {
    const query = `
      INSERT INTO livros (titulo, ano_publicacao, quantidade_total, quantidade_disponivel, autor_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, titulo, ano_publicacao, quantidade_total, quantidade_disponivel, autor_id, criado_em;
    `;
    const result = await pool.query<LivroRow>(query, [
      dados.titulo,
      dados.anoPublicacao,
      dados.quantidadeTotal,
      dados.quantidadeDisponivel,
      dados.autorId,
    ]);
    return mapearLivro(result.rows[0]);
  }

  /**
   * Lista todos os livros com o nome do autor usando INNER JOIN.
   */
  public async listarTodos(): Promise<ILivroDetalhado[]> {
    const query = `
      SELECT
        l.id,
        l.titulo,
        l.ano_publicacao,
        l.quantidade_total,
        l.quantidade_disponivel,
        l.autor_id,
        l.criado_em,
        a.nome AS autor_nome
      FROM livros l
      INNER JOIN autores a ON a.id = l.autor_id
      ORDER BY l.titulo ASC;
    `;
    const result = await pool.query<LivroDetalhadoRow>(query);
    return result.rows.map(mapearLivroDetalhado);
  }

  /**
   * Busca um livro pelo seu ID.
   */
  public async buscarPorId(id: number): Promise<Livro | null> {
    const query = `
      SELECT id, titulo, ano_publicacao, quantidade_total, quantidade_disponivel, autor_id, criado_em
      FROM livros
      WHERE id = $1;
    `;
    const result = await pool.query<LivroRow>(query, [id]);
    return result.rows[0] ? mapearLivro(result.rows[0]) : null;
  }

  /**
   * Atualiza os dados de um livro existente.
   */
  public async atualizar(id: number, dados: ILivro): Promise<Livro | null> {
    const query = `
      UPDATE livros
      SET
        titulo = $1,
        ano_publicacao = $2,
        quantidade_total = $3,
        quantidade_disponivel = $4,
        autor_id = $5
      WHERE id = $6
      RETURNING id, titulo, ano_publicacao, quantidade_total, quantidade_disponivel, autor_id, criado_em;
    `;
    const result = await pool.query<LivroRow>(query, [
      dados.titulo,
      dados.anoPublicacao,
      dados.quantidadeTotal,
      dados.quantidadeDisponivel,
      dados.autorId,
      id,
    ]);
    return result.rows[0] ? mapearLivro(result.rows[0]) : null;
  }

  /**
   * Exclui um livro pelo ID.
   */
  public async excluir(id: number): Promise<boolean> {
    const query = `
      DELETE FROM livros
      WHERE id = $1;
    `;
    const result = await pool.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }

  /**
   * Conta quantos empréstimos (históricos ou ativos) um livro possui.
   */
  public async contarEmprestimosPorLivro(livroId: number): Promise<number> {
    const query = `
      SELECT COUNT(*)::int AS total
      FROM emprestimos
      WHERE livro_id = $1;
    `;
    const result = await pool.query<{ total: number }>(query, [livroId]);
    return result.rows[0]?.total ?? 0;
  }
}
