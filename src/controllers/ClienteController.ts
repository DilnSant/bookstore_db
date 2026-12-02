import { ClienteService } from '../services/ClienteService';
import {
  exibirCabecalho,
  exibirErro,
  exibirSucesso,
  lerInteiroPositivo,
  lerTextoObrigatorio,
} from '../utils/input';

export class ClienteController {
  constructor(private readonly clienteService = new ClienteService()) {}

  public async cadastrar(): Promise<void> {
    try {
      exibirCabecalho('Cadastrar Cliente');
      const nome = await lerTextoObrigatorio('Nome completo: ', 'Nome do cliente');
      const email = await lerTextoObrigatorio('E-mail: ', 'E-mail');
      const telefone = await lerTextoObrigatorio('Telefone: ', 'Telefone');

      const cliente = await this.clienteService.cadastrar(nome, email, telefone);
      exibirSucesso(`Cliente "${cliente.nome}" cadastrado com ID ${cliente.id}.`);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async listar(): Promise<void> {
    try {
      exibirCabecalho('Lista de Clientes');
      const clientes = await this.clienteService.listarTodos();
      if (clientes.length === 0) {
        console.log('Nenhum cliente cadastrado.');
        return;
      }

      console.table(
        clientes.map((c) => ({
          ID: c.id,
          Nome: c.nome,
          Email: c.email,
          Telefone: c.telefone,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async consultarPorId(): Promise<void> {
    try {
      exibirCabecalho('Consultar Cliente por ID');
      const id = await lerInteiroPositivo('ID do cliente: ', 'ID do cliente');
      const cliente = await this.clienteService.buscarPorId(id);

      console.table([
        {
          ID: cliente.id,
          Nome: cliente.nome,
          Email: cliente.email,
          Telefone: cliente.telefone,
        },
      ]);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async atualizar(): Promise<void> {
    try {
      exibirCabecalho('Atualizar Cliente');
      const id = await lerInteiroPositivo('ID do cliente: ', 'ID do cliente');
      const clienteAtual = await this.clienteService.buscarPorId(id);

      console.log(`Editando cliente: ${clienteAtual.nome} (${clienteAtual.email})`);
      const nome = await lerTextoObrigatorio('Novo nome: ', 'Nome do cliente');
      const email = await lerTextoObrigatorio('Novo e-mail: ', 'E-mail');
      const telefone = await lerTextoObrigatorio('Novo telefone: ', 'Telefone');

      const atualizado = await this.clienteService.atualizar(id, nome, email, telefone);
      exibirSucesso(`Cliente ID ${atualizado.id} atualizado com sucesso.`);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async excluir(): Promise<void> {
    try {
      exibirCabecalho('Excluir Cliente');
      const id = await lerInteiroPositivo('ID do cliente: ', 'ID do cliente');
      await this.clienteService.excluir(id);
      exibirSucesso(`Cliente ID ${id} excluído com sucesso.`);
    } catch (error) {
      exibirErro(error);
    }
  }
}
