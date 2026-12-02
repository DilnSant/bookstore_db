/**
 * Valida e remove espaços extras de um texto obrigatório.
 */
export function validarTextoObrigatorio(valor: string, nomeCampo: string): string {
  const textoLimpo = valor.trim();
  if (!textoLimpo) {
    throw new Error(`O campo "${nomeCampo}" não pode estar vazio.`);
  }
  return textoLimpo;
}

/**
 * Valida e normaliza um endereço de e-mail.
 */
export function validarEmail(email: string): string {
  const emailLimpo = validarTextoObrigatorio(email, 'E-mail').toLowerCase();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(emailLimpo)) {
    throw new Error('Formato de e-mail inválido.');
  }
  return emailLimpo;
}

/**
 * Converte e valida se o valor é um número inteiro estritamente positivo (> 0).
 */
export function validarInteiroPositivo(valor: string | number, nomeCampo: string): number {
  const texto = typeof valor === 'number' ? String(valor) : valor.trim();
  if (!/^\d+$/.test(texto)) {
    throw new Error(`O campo "${nomeCampo}" deve ser um número inteiro positivo.`);
  }
  const numero = Number(texto);
  if (!Number.isSafeInteger(numero) || numero <= 0) {
    throw new Error(`O campo "${nomeCampo}" deve ser um número inteiro maior que zero.`);
  }
  return numero;
}

/**
 * Converte e valida se o valor é um número inteiro não negativo (>= 0).
 */
export function validarInteiroNaoNegativo(valor: string | number, nomeCampo: string): number {
  const texto = typeof valor === 'number' ? String(valor) : valor.trim();
  if (!/^\d+$/.test(texto)) {
    throw new Error(`O campo "${nomeCampo}" deve ser um número inteiro igual ou maior que zero.`);
  }
  const numero = Number(texto);
  if (!Number.isSafeInteger(numero) || numero < 0) {
    throw new Error(`O campo "${nomeCampo}" não pode ser negativo.`);
  }
  return numero;
}

/**
 * Formata um objeto Date para exibição amigável no terminal.
 */
export function formatarData(data?: Date | null): string {
  if (!data) {
    return '-';
  }
  return new Date(data).toLocaleString('pt-BR');
}
