import { exibirCabecalho, lerOpcao, pausar } from '../utils/input';
import { exibirMenuAutores } from './autorMenu';
import { exibirMenuClientes } from './clienteMenu';
import { exibirMenuEmprestimos } from './emprestimoMenu';
import { exibirMenuLivros } from './livroMenu';
import { exibirMenuRelatorios } from './relatorioMenu';

/**
 * Exibe o menu principal do BookStore Manager CLI e gerencia a navegação.
 */
export async function exibirMenuPrincipal(): Promise<void> {
  let executando = true;

  while (executando) {
    exibirCabecalho('BookStore Manager CLI - Menu Principal');
    console.log('1 - Autores');
    console.log('2 - Livros');
    console.log('3 - Clientes');
    console.log('4 - Empréstimos');
    console.log('5 - Relatórios');
    console.log('0 - Encerrar aplicação');

    const opcao = await lerOpcao();

    switch (opcao) {
      case '1':
        await exibirMenuAutores();
        break;
      case '2':
        await exibirMenuLivros();
        break;
      case '3':
        await exibirMenuClientes();
        break;
      case '4':
        await exibirMenuEmprestimos();
        break;
      case '5':
        await exibirMenuRelatorios();
        break;
      case '0':
        executando = false;
        console.log('\nEncerrando BookStore Manager CLI. Até logo!');
        break;
      default:
        console.log('\n[AVISO] Opção inválida. Tente novamente.');
        await pausar();
        break;
    }
  }
}
