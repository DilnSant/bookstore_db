import { Cliente } from '../models/Cliente';
import { ClienteRepository } from '../repositories/ClienteRepository';
import {
  validarEmail,
  validarInteiroPositivo,
  validarTextoObrigatorio,
} from '../utils/validators';

export class ClienteService {
  constructor(private readonly clienteRepository = new ClienteRepository()) {}

  /**
   * Cadastra um novo cliente bloqueando e-mail duplicado.
   */
  public async cadastrar(nome: string, email: string, telefone: string): Promise<Cliente> {
    const nomeValido = validarTextoObrigatorio(nome, 'Nome do cliente');
    const emailValido = validarEmail(email);
    const telefoneValido = validarTextoObrigatorio(telefone, 'Telefone');

    const existente = await this.clienteRepository.buscarPorEmail(emailValido);
    if (existente) {
      throw new Error(`Já existe um cliente cadastrado com o e-mail "${emailValido}".`);
    }

    return this.clienteRepository.criar({
      nome: nomeValido,
      email: emailValido,
      telefone: telefoneValido,
    });
  }

  /**
   * Lista todos os clientes cadastrados.
   */
  public async listarTodos(): Promise<Cliente[]> {
    return this.clienteRepository.listarTodos();
  }

  /**
   * Busca um cliente pelo ID ou lança erro se não encontrado.
   */
  public async buscarPorId(id: number): Promise<Cliente> {
    const idValido = validarInteiroPositivo(id, 'ID do cliente');
    const cliente = await this.clienteRepository.buscarPorId(idValido);
    if (!cliente) {
      throw new Error(`Cliente com ID ${idValido} não encontrado.`);
    }
    return cliente;
  }

  /**
   * Atualiza os dados de um cliente validando unicidade de e-mail.
   */
  public async atualizar(
    id: number,
    nome: string,
    email: string,
    telefone: string
  ): Promise<Cliente> {
    const idValido = validarInteiroPositivo(id, 'ID do cliente');
    await this.buscarPorId(idValido);

    const nomeValido = validarTextoObrigatorio(nome, 'Nome do cliente');
    const emailValido = validarEmail(email);
    const telefoneValido = validarTextoObrigatorio(telefone, 'Telefone');

    const clienteComMesmoEmail = await this.clienteRepository.buscarPorEmail(emailValido);
    if (clienteComMesmoEmail && clienteComMesmoEmail.id !== idValido) {
      throw new Error(`O e-mail "${emailValido}" já está em uso por outro cliente.`);
    }

    const atualizado = await this.clienteRepository.atualizar(idValido, {
      nome: nomeValido,
      email: emailValido,
      telefone: telefoneValido,
    });
    if (!atualizado) {
      throw new Error(`Não foi possível atualizar o cliente com ID ${idValido}.`);
    }
    return atualizado;
  }

  /**
   * Exclui um cliente caso não possua empréstimos vinculados.
   */
  public async excluir(id: number): Promise<void> {
    const idValido = validarInteiroPositivo(id, 'ID do cliente');
    await this.buscarPorId(idValido);

    const totalEmprestimos = await this.clienteRepository.contarEmprestimosPorCliente(idValido);
    if (totalEmprestimos > 0) {
      throw new Error(
        `Não é possível excluir o cliente (ID ${idValido}), pois existem ${totalEmprestimos} empréstimo(s) vinculado(s) a ele.`
      );
    }

    const excluido = await this.clienteRepository.excluir(idValido);
    if (!excluido) {
      throw new Error(`Não foi possível excluir o cliente com ID ${idValido}.`);
    }
  }
}
