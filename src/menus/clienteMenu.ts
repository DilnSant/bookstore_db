import { ClienteController } from '../controllers/ClienteController';
import { executarSubmenu } from './menuHelper';

const controller = new ClienteController();

export async function exibirMenuClientes(): Promise<void> {
  await executarSubmenu('Menu de Clientes', [
    { chave: '1', descricao: 'Cadastrar cliente', acao: () => controller.cadastrar() },
    { chave: '2', descricao: 'Listar clientes', acao: () => controller.listar() },
    { chave: '3', descricao: 'Consultar cliente por ID', acao: () => controller.consultarPorId() },
    { chave: '4', descricao: 'Atualizar cliente', acao: () => controller.atualizar() },
    { chave: '5', descricao: 'Excluir cliente', acao: () => controller.excluir() },
  ]);
}
