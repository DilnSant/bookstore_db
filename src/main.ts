import { encerrarConexao, testarConexao } from './database/connection';
import { exibirMenuPrincipal } from './menus/mainMenu';
import { exibirErro, fecharLeitura } from './utils/input';

/**
 * Ponto de entrada da aplicação BookStore Manager CLI.
 */
async function main(): Promise<void> {
  try {
    console.log('Conectando ao banco de dados PostgreSQL...');
    await testarConexao();
    console.log('Conexão estabelecida com sucesso!');

    await exibirMenuPrincipal();
  } catch (error) {
    exibirErro(error);
    process.exitCode = 1;
  } finally {
    fecharLeitura();
    await encerrarConexao();
  }
}

void main();
