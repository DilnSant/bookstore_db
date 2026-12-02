import { RelatorioController } from '../controllers/RelatorioController';
import { executarSubmenu } from './menuHelper';

const controller = new RelatorioController();

export async function exibirMenuRelatorios(): Promise<void> {
  await executarSubmenu('Menu de Relatórios', [
    { chave: '1', descricao: 'Livros disponíveis', acao: () => controller.livrosDisponiveis() },
    { chave: '2', descricao: 'Livros emprestados', acao: () => controller.livrosEmprestados() },
    { chave: '3', descricao: 'Livros cadastrados por autor', acao: () => controller.livrosPorAutor() },
    {
      chave: '4',
      descricao: 'Quantidade de empréstimos por livro',
      acao: () => controller.emprestimosPorLivro(),
    },
    {
      chave: '5',
      descricao: 'Clientes com empréstimos ativos',
      acao: () => controller.clientesComEmprestimosAtivos(),
    },
  ]);
}
