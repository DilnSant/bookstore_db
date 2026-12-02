import { EmprestimoService } from '../services/EmprestimoService';
import {
  exibirCabecalho,
  exibirErro,
  exibirSucesso,
  lerInteiroPositivo,
} from '../utils/input';
import { formatarData } from '../utils/validators';

export class EmprestimoController {
  constructor(private readonly emprestimoService = new EmprestimoService()) {}

  public async realizar(): Promise<void> {
    try {
      exibirCabecalho('Realizar Empréstimo');
      const livroId = await lerInteiroPositivo('ID do livro: ', 'ID do livro');
      const clienteId = await lerInteiroPositivo('ID do cliente: ', 'ID do cliente');

      const emprestimo = await this.emprestimoService.realizarEmprestimo(livroId, clienteId);
      exibirSucesso(
        `Empréstimo registrado com ID ${emprestimo.id} em ${formatarData(emprestimo.dataEmprestimo)}.`
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async listar(apenasAtivos = false): Promise<void> {
    try {
      exibirCabecalho(apenasAtivos ? 'Empréstimos Ativos' : 'Todos os Empréstimos');
      const emprestimos = await this.emprestimoService.listar(apenasAtivos);
      if (emprestimos.length === 0) {
        console.log('Nenhum empréstimo encontrado.');
        return;
      }

      console.table(
        emprestimos.map((e) => ({
          ID: e.id,
          Livro: e.livroTitulo,
          Cliente: e.clienteNome,
          Status: e.status,
          'Data Empréstimo': formatarData(e.dataEmprestimo),
          'Data Devolução': formatarData(e.dataDevolucao),
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async registrarDevolucao(): Promise<void> {
    try {
      exibirCabecalho('Registrar Devolução');
      const emprestimoId = await lerInteiroPositivo('ID do empréstimo: ', 'ID do empréstimo');
      const devolvido = await this.emprestimoService.registrarDevolucao(emprestimoId);
      exibirSucesso(
        `Devolução do empréstimo ID ${devolvido.id} registrada em ${formatarData(devolvido.dataDevolucao)}.`
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async excluir(): Promise<void> {
    try {
      exibirCabecalho('Excluir Registro de Empréstimo');
      const emprestimoId = await lerInteiroPositivo('ID do empréstimo: ', 'ID do empréstimo');
      await this.emprestimoService.excluir(emprestimoId);
      exibirSucesso(`Empréstimo ID ${emprestimoId} excluído com sucesso.`);
    } catch (error) {
      exibirErro(error);
    }
  }
}
