import { ILivroDetalhado, Livro } from '../models/Livro';
import { AutorRepository } from '../repositories/AutorRepository';
import { LivroRepository } from '../repositories/LivroRepository';
import {
  validarInteiroNaoNegativo,
  validarInteiroPositivo,
  validarTextoObrigatorio,
} from '../utils/validators';

export class LivroService {
  constructor(
    private readonly livroRepository = new LivroRepository(),
    private readonly autorRepository = new AutorRepository()
  ) {}

  /**
   * Cadastra um novo livro vinculado a um autor existente.
   */
  public async cadastrar(
    titulo: string,
    anoPublicacao: number,
    quantidadeTotal: number,
    autorId: number
  ): Promise<Livro> {
    const tituloValido = validarTextoObrigatorio(titulo, 'Título');
    const anoValido = validarInteiroPositivo(anoPublicacao, 'Ano de publicação');
    const qtdValida = validarInteiroNaoNegativo(quantidadeTotal, 'Quantidade total');
    const autorIdValido = validarInteiroPositivo(autorId, 'ID do autor');

    const autor = await this.autorRepository.buscarPorId(autorIdValido);
    if (!autor) {
      throw new Error(`Autor com ID ${autorIdValido} não encontrado. Cadastre o autor primeiro.`);
    }

    return this.livroRepository.criar({
      titulo: tituloValido,
      anoPublicacao: anoValido,
      quantidadeTotal: qtdValida,
      quantidadeDisponivel: qtdValida,
      autorId: autorIdValido,
    });
  }

  /**
   * Lista todos os livros com o nome do respectivo autor.
   */
  public async listarTodos(): Promise<ILivroDetalhado[]> {
    return this.livroRepository.listarTodos();
  }

  /**
   * Busca um livro pelo ID ou lança erro caso não exista.
   */
  public async buscarPorId(id: number): Promise<Livro> {
    const idValido = validarInteiroPositivo(id, 'ID do livro');
    const livro = await this.livroRepository.buscarPorId(idValido);
    if (!livro) {
      throw new Error(`Livro com ID ${idValido} não encontrado.`);
    }
    return livro;
  }

  /**
   * Atualiza os dados de um livro preservando a consistência dos exemplares emprestados.
   */
  public async atualizar(
    id: number,
    titulo: string,
    anoPublicacao: number,
    quantidadeTotal: number,
    autorId: number
  ): Promise<Livro> {
    const idValido = validarInteiroPositivo(id, 'ID do livro');
    const livroAtual = await this.buscarPorId(idValido);

    const tituloValido = validarTextoObrigatorio(titulo, 'Título');
    const anoValido = validarInteiroPositivo(anoPublicacao, 'Ano de publicação');
    const novaQtdTotal = validarInteiroNaoNegativo(quantidadeTotal, 'Quantidade total');
    const autorIdValido = validarInteiroPositivo(autorId, 'ID do autor');

    const autor = await this.autorRepository.buscarPorId(autorIdValido);
    if (!autor) {
      throw new Error(`Autor com ID ${autorIdValido} não encontrado.`);
    }

    const exemplaresEmprestados = livroAtual.quantidadeTotal - livroAtual.quantidadeDisponivel;
    if (novaQtdTotal < exemplaresEmprestados) {
      throw new Error(
        `A quantidade total (${novaQtdTotal}) não pode ser menor que a quantidade atualmente emprestada (${exemplaresEmprestados}).`
      );
    }

    const novaQtdDisponivel = novaQtdTotal - exemplaresEmprestados;
    const atualizado = await this.livroRepository.atualizar(idValido, {
      titulo: tituloValido,
      anoPublicacao: anoValido,
      quantidadeTotal: novaQtdTotal,
      quantidadeDisponivel: novaQtdDisponivel,
      autorId: autorIdValido,
    });

    if (!atualizado) {
      throw new Error(`Não foi possível atualizar o livro com ID ${idValido}.`);
    }
    return atualizado;
  }

  /**
   * Exclui um livro caso não possua empréstimos vinculados.
   */
  public async excluir(id: number): Promise<void> {
    const idValido = validarInteiroPositivo(id, 'ID do livro');
    await this.buscarPorId(idValido);

    const totalEmprestimos = await this.livroRepository.contarEmprestimosPorLivro(idValido);
    if (totalEmprestimos > 0) {
      throw new Error(
        `Não é possível excluir o livro (ID ${idValido}), pois existem ${totalEmprestimos} empréstimo(s) vinculado(s) a ele.`
      );
    }

    const excluido = await this.livroRepository.excluir(idValido);
    if (!excluido) {
      throw new Error(`Não foi possível excluir o livro com ID ${idValido}.`);
    }
  }
}
