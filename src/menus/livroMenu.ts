import { LivroController } from '../controllers/LivroController';
import { executarSubmenu } from './menuHelper';

const controller = new LivroController();

export async function exibirMenuLivros(): Promise<void> {
  await executarSubmenu('Menu de Livros', [
    { chave: '1', descricao: 'Cadastrar livro', acao: () => controller.cadastrar() },
    { chave: '2', descricao: 'Listar livros', acao: () => controller.listar() },
    { chave: '3', descricao: 'Consultar livro por ID', acao: () => controller.consultarPorId() },
    { chave: '4', descricao: 'Atualizar livro', acao: () => controller.atualizar() },
    { chave: '5', descricao: 'Excluir livro', acao: () => controller.excluir() },
  ]);
}
