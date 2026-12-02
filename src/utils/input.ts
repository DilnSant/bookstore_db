import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import {
  validarInteiroNaoNegativo,
  validarInteiroPositivo,
  validarTextoObrigatorio,
} from './validators';

const rl = readline.createInterface({ input, output });

/**
 * Lê uma linha de texto do terminal removendo espaços nas extremidades.
 */
export async function lerTexto(pergunta: string): Promise<string> {
  const resposta = await rl.question(pergunta);
  return resposta.trim();
}

/**
 * Lê um texto obrigatório do terminal e valida se não está vazio.
 */
export async function lerTextoObrigatorio(pergunta: string, nomeCampo: string): Promise<string> {
  const resposta = await lerTexto(pergunta);
  return validarTextoObrigatorio(resposta, nomeCampo);
}

/**
 * Lê um número inteiro positivo (> 0) do terminal.
 */
export async function lerInteiroPositivo(
  pergunta: string,
  nomeCampo = 'Valor'
): Promise<number> {
  const resposta = await lerTexto(pergunta);
  return validarInteiroPositivo(resposta, nomeCampo);
}

/**
 * Lê um número inteiro não negativo (>= 0) do terminal.
 */
export async function lerInteiroNaoNegativo(
  pergunta: string,
  nomeCampo = 'Valor'
): Promise<number> {
  const resposta = await lerTexto(pergunta);
  return validarInteiroNaoNegativo(resposta, nomeCampo);
}

/**
 * Lê a opção escolhida pelo usuário em um menu.
 */
export async function lerOpcao(pergunta = 'Escolha uma opção: '): Promise<string> {
  return lerTexto(pergunta);
}

/**
 * Aguarda o usuário pressionar ENTER para continuar.
 */
export async function pausar(): Promise<void> {
  await rl.question('\nPressione ENTER para continuar...');
}

/**
 * Fecha a interface de leitura do terminal.
 */
export function fecharLeitura(): void {
  rl.close();
}

/**
 * Exibe um cabeçalho padronizado no terminal.
 */
export function exibirCabecalho(titulo: string): void {
  console.log(`\n=== ${titulo} ===`);
}

/**
 * Exibe mensagem de sucesso formatada.
 */
export function exibirSucesso(mensagem: string): void {
  console.log(`\n[SUCESSO] ${mensagem}`);
}

/**
 * Exibe mensagem de erro clara sem encerrar a aplicação.
 */
export function exibirErro(erro: unknown): void {
  const mensagem = erro instanceof Error ? erro.message : 'Ocorreu um erro inesperado.';
  console.error(`\n[ERRO] ${mensagem}`);
}
