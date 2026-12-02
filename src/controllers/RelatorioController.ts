import { RelatorioService } from '../services/RelatorioService';
import { exibirCabecalho, exibirErro } from '../utils/input';
import { formatarData } from '../utils/validators';

export class RelatorioController {
  constructor(private readonly relatorioService = new RelatorioService()) {}

  public async livrosDisponiveis(): Promise<void> {
    try {
      exibirCabecalho('Relatório: Livros Disponíveis');
      const dados = await this.relatorioService.livrosDisponiveis();
      if (dados.length === 0) {
        console.log('Nenhum livro disponível no momento.');
        return;
      }

      console.table(
        dados.map((d) => ({
          ID: d.id,
          Título: d.titulo,
          Autor: d.autorNome,
          Disponível: d.quantidadeDisponivel,
          Total: d.quantidadeTotal,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async livrosEmprestados(): Promise<void> {
    try {
      exibirCabecalho('Relatório: Livros Emprestados (Ativos)');
      const dados = await this.relatorioService.livrosEmprestados();
      if (dados.length === 0) {
        console.log('Nenhum livro emprestado no momento.');
        return;
      }

      console.table(
        dados.map((d) => ({
          'ID Empréstimo': d.emprestimoId,
          Livro: d.livroTitulo,
          Autor: d.autorNome,
          Cliente: d.clienteNome,
          'Data Empréstimo': formatarData(d.dataEmprestimo),
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async livrosPorAutor(): Promise<void> {
    try {
      exibirCabecalho('Relatório: Livros Cadastrados por Autor');
      const dados = await this.relatorioService.livrosPorAutor();
      if (dados.length === 0) {
        console.log('Nenhum autor cadastrado.');
        return;
      }

      console.table(
        dados.map((d) => ({
          'ID Autor': d.autorId,
          Autor: d.autorNome,
          Nacionalidade: d.nacionalidade,
          'Títulos Cadastrados': d.totalTitulos,
          'Total de Exemplares': d.totalExemplares,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async emprestimosPorLivro(): Promise<void> {
    try {
      exibirCabecalho('Relatório: Quantidade de Empréstimos por Livro (Top 10)');
      const dados = await this.relatorioService.emprestimosPorLivro(10);
      if (dados.length === 0) {
        console.log('Nenhum livro cadastrado.');
        return;
      }

      console.table(
        dados.map((d) => ({
          'ID Livro': d.livroId,
          Título: d.titulo,
          Autor: d.autorNome,
          'Total de Empréstimos': d.totalEmprestimos,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async clientesComEmprestimosAtivos(): Promise<void> {
    try {
      exibirCabecalho('Relatório: Clientes com Empréstimos Ativos');
      const dados = await this.relatorioService.clientesComEmprestimosAtivos();
      if (dados.length === 0) {
        console.log('Nenhum cliente possui empréstimos ativos no momento.');
        return;
      }

      console.table(
        dados.map((d) => ({
          'ID Cliente': d.clienteId,
          Cliente: d.clienteNome,
          Email: d.email,
          'Empréstimos Ativos': d.emprestimosAtivos,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }
}
