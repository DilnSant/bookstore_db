import { exibirCabecalho, lerOpcao, pausar } from '../utils/input';

export interface OpcaoMenu {
  chave: string;
  descricao: string;
  acao: () => Promise<void>;
}

/**
 * Executa um loop de submenu padronizado até o usuário escolher voltar ('0').
 */
export async function executarSubmenu(titulo: string, opcoes: OpcaoMenu[]): Promise<void> {
  let executando = true;

  while (executando) {
    exibirCabecalho(titulo);
    for (const opcao of opcoes) {
      console.log(`${opcao.chave} - ${opcao.descricao}`);
    }
    console.log('0 - Voltar ao menu principal');

    const escolha = await lerOpcao();
    if (escolha === '0') {
      executando = false;
      continue;
    }

    const selecionada = opcoes.find((o) => o.chave === escolha);
    if (!selecionada) {
      console.log('\n[AVISO] Opção inválida. Tente novamente.');
      await pausar();
      continue;
    }

    await selecionada.acao();
    await pausar();
  }
}
