import { pool } from '../database/connection';
import { Autor, IAutor } from '../models/Autor';

interface AutorRow {
  id: number;
  nome: string;
  nacionalidade: string;
  criado_em: Date;
}

function mapearAutor(row: AutorRow): Autor {
  return new Autor({
    id: row.id,
    nome: row.nome,
    nacionalidade: row.nacionalidade,
    criadoEm: row.criado_em,
  });
}

export class AutorRepository {
  /**
   * Insere um novo autor no banco de dados.
   */
  public async criar(dados: IAutor): Promise<Autor> {
    const query = `
      INSERT INTO autores (nome, nacionalidade)
      VALUES ($1, $2)
      RETURNING id, nome, nacionalidade, criado_em;
    `;
    const result = await pool.query<AutorRow>(query, [dados.nome, dados.nacionalidade]);
    return mapearAutor(result.rows[0]);
  }

  /**
   * Lista todos os autores ordenados pelo nome.
   */
  public async listarTodos(): Promise<Autor[]> {
    const query = `
      SELECT id, nome, nacionalidade, criado_em
      FROM autores
      ORDER BY nome ASC;
    `;
    const result = await pool.query<AutorRow>(query);
    return result.rows.map(mapearAutor);
  }

  /**
   * Busca um autor pelo seu ID.
   */
  public async buscarPorId(id: number): Promise<Autor | null> {
    const query = `
      SELECT id, nome, nacionalidade, criado_em
      FROM autores
      WHERE id = $1;
    `;
    const result = await pool.query<AutorRow>(query, [id]);
    return result.rows[0] ? mapearAutor(result.rows[0]) : null;
  }

  /**
   * Atualiza os dados de um autor existente.
   */
  public async atualizar(id: number, dados: IAutor): Promise<Autor | null> {
    const query = `
      UPDATE autores
      SET nome = $1, nacionalidade = $2
      WHERE id = $3
      RETURNING id, nome, nacionalidade, criado_em;
    `;
    const result = await pool.query<AutorRow>(query, [dados.nome, dados.nacionalidade, id]);
    return result.rows[0] ? mapearAutor(result.rows[0]) : null;
  }

  /**
   * Exclui um autor pelo ID.
   */
  public async excluir(id: number): Promise<boolean> {
    const query = `
      DELETE FROM autores
      WHERE id = $1;
    `;
    const result = await pool.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }

  /**
   * Conta quantos livros estão vinculados a um autor.
   */
  public async contarLivrosPorAutor(autorId: number): Promise<number> {
    const query = `
      SELECT COUNT(*)::int AS total
      FROM livros
      WHERE autor_id = $1;
    `;
    const result = await pool.query<{ total: number }>(query, [autorId]);
    return result.rows[0]?.total ?? 0;
  }
}
