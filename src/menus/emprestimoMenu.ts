import { EmprestimoController } from '../controllers/EmprestimoController';
import { executarSubmenu } from './menuHelper';

const controller = new EmprestimoController();

export async function exibirMenuEmprestimos(): Promise<void> {
  await executarSubmenu('Menu de Empréstimos', [
    { chave: '1', descricao: 'Realizar empréstimo', acao: () => controller.realizar() },
    { chave: '2', descricao: 'Listar todos os empréstimos', acao: () => controller.listar(false) },
    { chave: '3', descricao: 'Listar empréstimos ativos', acao: () => controller.listar(true) },
    { chave: '4', descricao: 'Registrar devolução', acao: () => controller.registrarDevolucao() },
    { chave: '5', descricao: 'Excluir empréstimo devolvido', acao: () => controller.excluir() },
  ]);
}
