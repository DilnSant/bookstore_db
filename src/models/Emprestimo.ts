export type StatusEmprestimo = 'ATIVO' | 'DEVOLVIDO';

export interface IEmprestimo {
  id?: number;
  livroId: number;
  clienteId: number;
  dataEmprestimo?: Date;
  dataDevolucao?: Date | null;
  status: StatusEmprestimo;
}

export interface IEmprestimoDetalhado extends IEmprestimo {
  livroTitulo: string;
  clienteNome: string;
  clienteEmail: string;
}

/**
 * Representa um empréstimo de livro associado a um cliente.
 */
export class Emprestimo implements IEmprestimo {
  private readonly _id?: number;
  private _livroId: number;
  private _clienteId: number;
  private readonly _dataEmprestimo?: Date;
  private _dataDevolucao?: Date | null;
  private _status: StatusEmprestimo;

  constructor(dados: IEmprestimo) {
    this._id = dados.id;
    this._livroId = dados.livroId;
    this._clienteId = dados.clienteId;
    this._dataEmprestimo = dados.dataEmprestimo;
    this._dataDevolucao = dados.dataDevolucao ?? null;
    this._status = dados.status;
  }

  public get id(): number | undefined {
    return this._id;
  }

  public get livroId(): number {
    return this._livroId;
  }

  public set livroId(valor: number) {
    this._livroId = valor;
  }

  public get clienteId(): number {
    return this._clienteId;
  }

  public set clienteId(valor: number) {
    this._clienteId = valor;
  }

  public get dataEmprestimo(): Date | undefined {
    return this._dataEmprestimo;
  }

  public get dataDevolucao(): Date | null | undefined {
    return this._dataDevolucao;
  }

  public set dataDevolucao(valor: Date | null | undefined) {
    this._dataDevolucao = valor ?? null;
  }

  public get status(): StatusEmprestimo {
    return this._status;
  }

  public set status(valor: StatusEmprestimo) {
    this._status = valor;
  }
}
