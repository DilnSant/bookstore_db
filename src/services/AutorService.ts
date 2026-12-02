import { Autor } from '../models/Autor';
import { AutorRepository } from '../repositories/AutorRepository';
import { validarInteiroPositivo, validarTextoObrigatorio } from '../utils/validators';

export class AutorService {
  constructor(private readonly autorRepository = new AutorRepository()) {}

  /**
   * Cadastra um novo autor após validar os campos obrigatórios.
   */
  public async cadastrar(nome: string, nacionalidade: string): Promise<Autor> {
    const nomeValido = validarTextoObrigatorio(nome, 'Nome do autor');
    const nacionalidadeValida = validarTextoObrigatorio(nacionalidade, 'Nacionalidade');

    return this.autorRepository.criar({
      nome: nomeValido,
      nacionalidade: nacionalidadeValida,
    });
  }

  /**
   * Lista todos os autores cadastrados.
   */
  public async listarTodos(): Promise<Autor[]> {
    return this.autorRepository.listarTodos();
  }

  /**
   * Busca um autor pelo ID ou lança erro caso não seja encontrado.
   */
  public async buscarPorId(id: number): Promise<Autor> {
    const idValido = validarInteiroPositivo(id, 'ID do autor');
    const autor = await this.autorRepository.buscarPorId(idValido);
    if (!autor) {
      throw new Error(`Autor com ID ${idValido} não encontrado.`);
    }
    return autor;
  }

  /**
   * Atualiza os dados de um autor existente.
   */
  public async atualizar(id: number, nome: string, nacionalidade: string): Promise<Autor> {
    const idValido = validarInteiroPositivo(id, 'ID do autor');
    await this.buscarPorId(idValido);

    const nomeValido = validarTextoObrigatorio(nome, 'Nome do autor');
    const nacionalidadeValida = validarTextoObrigatorio(nacionalidade, 'Nacionalidade');

    const atualizado = await this.autorRepository.atualizar(idValido, {
      nome: nomeValido,
      nacionalidade: nacionalidadeValida,
    });
    if (!atualizado) {
      throw new Error(`Não foi possível atualizar o autor com ID ${idValido}.`);
    }
    return atualizado;
  }

  /**
   * Exclui um autor, bloqueando a operação caso existam livros vinculados.
   */
  public async excluir(id: number): Promise<void> {
    const idValido = validarInteiroPositivo(id, 'ID do autor');
    await this.buscarPorId(idValido);

    const totalLivros = await this.autorRepository.contarLivrosPorAutor(idValido);
    if (totalLivros > 0) {
      throw new Error(
        `Não é possível excluir o autor (ID ${idValido}), pois existem ${totalLivros} livro(s) vinculado(s) a ele.`
      );
    }

    const excluido = await this.autorRepository.excluir(idValido);
    if (!excluido) {
      throw new Error(`Não foi possível excluir o autor com ID ${idValido}.`);
    }
  }
}
