import { AutorController } from '../controllers/AutorController';
import { executarSubmenu } from './menuHelper';

const controller = new AutorController();

export async function exibirMenuAutores(): Promise<void> {
  await executarSubmenu('Menu de Autores', [
    { chave: '1', descricao: 'Cadastrar autor', acao: () => controller.cadastrar() },
    { chave: '2', descricao: 'Listar autores', acao: () => controller.listar() },
    { chave: '3', descricao: 'Consultar autor por ID', acao: () => controller.consultarPorId() },
    { chave: '4', descricao: 'Atualizar autor', acao: () => controller.atualizar() },
    { chave: '5', descricao: 'Excluir autor', acao: () => controller.excluir() },
  ]);
}
