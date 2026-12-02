import { Emprestimo, IEmprestimoDetalhado } from '../models/Emprestimo';
import { ClienteRepository } from '../repositories/ClienteRepository';
import { EmprestimoRepository } from '../repositories/EmprestimoRepository';
import { LivroRepository } from '../repositories/LivroRepository';
import { validarInteiroPositivo } from '../utils/validators';

export class EmprestimoService {
  constructor(
    private readonly emprestimoRepository = new EmprestimoRepository(),
    private readonly livroRepository = new LivroRepository(),
    private readonly clienteRepository = new ClienteRepository()
  ) {}
  
  /**
 * Serviço responsável pelas regras de negócio de empréstimos e devoluções,
 * garantindo validação de estoque e integridade transacional no PostgreSQL.
 */

  /**
   * Realiza um empréstimo validando existência de livro/cliente e disponibilidade.
   */
  public async realizarEmprestimo(livroId: number, clienteId: number): Promise<Emprestimo> {
    const livroIdValido = validarInteiroPositivo(livroId, 'ID do livro');
    const clienteIdValido = validarInteiroPositivo(clienteId, 'ID do cliente');

    const livro = await this.livroRepository.buscarPorId(livroIdValido);
    if (!livro) {
      throw new Error(`Livro com ID ${livroIdValido} não encontrado.`);
    }

    if (livro.quantidadeDisponivel <= 0) {
      throw new Error(
        `O livro "${livro.titulo}" não possui exemplares disponíveis para empréstimo no momento.`
      );
    }

    const cliente = await this.clienteRepository.buscarPorId(clienteIdValido);
    if (!cliente) {
      throw new Error(`Cliente com ID ${clienteIdValido} não encontrado.`);
    }

    return this.emprestimoRepository.criar(livroIdValido, clienteIdValido);
  }

  /**
   * Lista empréstimos com dados de livro, cliente e datas.
   */
  public async listar(apenasAtivos = false): Promise<IEmprestimoDetalhado[]> {
    return this.emprestimoRepository.listarTodos(apenasAtivos);
  }

  /**
   * Registra a devolução de um empréstimo ativo e atualiza a quantidade disponível do livro.
   */
  public async registrarDevolucao(emprestimoId: number): Promise<Emprestimo> {
    const idValido = validarInteiroPositivo(emprestimoId, 'ID do empréstimo');
    const emprestimo = await this.emprestimoRepository.buscarPorId(idValido);

    if (!emprestimo) {
      throw new Error(`Empréstimo com ID ${idValido} não encontrado.`);
    }

    if (emprestimo.status === 'DEVOLVIDO') {
      throw new Error(`O empréstimo ID ${idValido} já foi devolvido anteriormente.`);
    }

    const devolvido = await this.emprestimoRepository.registrarDevolucao(idValido);
    if (!devolvido) {
      throw new Error(`Não foi possível registrar a devolução do empréstimo ID ${idValido}.`);
    }
    return devolvido;
  }

  /**
   * Exclui um registro de empréstimo apenas se já tiver sido devolvido.
   */
  public async excluir(emprestimoId: number): Promise<void> {
    const idValido = validarInteiroPositivo(emprestimoId, 'ID do empréstimo');
    const emprestimo = await this.emprestimoRepository.buscarPorId(idValido);

    if (!emprestimo) {
      throw new Error(`Empréstimo com ID ${idValido} não encontrado.`);
    }

    if (emprestimo.status === 'ATIVO') {
      throw new Error(
        `Não é possível excluir o empréstimo ID ${idValido} enquanto estiver ATIVO. Registre a devolução primeiro.`
      );
    }

    const excluido = await this.emprestimoRepository.excluir(idValido);
    if (!excluido) {
      throw new Error(`Não foi possível excluir o empréstimo ID ${idValido}.`);
    }
  }
}
