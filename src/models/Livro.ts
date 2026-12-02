export interface ILivro {
  id?: number;
  titulo: string;
  anoPublicacao: number;
  quantidadeTotal: number;
  quantidadeDisponivel: number;
  autorId: number;
  criadoEm?: Date;
}

export interface ILivroDetalhado extends ILivro {
  autorNome: string;
}

/**
 * Representa um livro do acervo da livraria/biblioteca.
 */
export class Livro implements ILivro {
  private readonly _id?: number;
  private _titulo: string;
  private _anoPublicacao: number;
  private _quantidadeTotal: number;
  private _quantidadeDisponivel: number;
  private _autorId: number;
  private readonly _criadoEm?: Date;

  constructor(dados: ILivro) {
    this._id = dados.id;
    this._titulo = dados.titulo;
    this._anoPublicacao = dados.anoPublicacao;
    this._quantidadeTotal = dados.quantidadeTotal;
    this._quantidadeDisponivel = dados.quantidadeDisponivel;
    this._autorId = dados.autorId;
    this._criadoEm = dados.criadoEm;
  }

  public get id(): number | undefined {
    return this._id;
  }

  public get titulo(): string {
    return this._titulo;
  }

  public set titulo(valor: string) {
    this._titulo = valor;
  }

  public get anoPublicacao(): number {
    return this._anoPublicacao;
  }

  public set anoPublicacao(valor: number) {
    this._anoPublicacao = valor;
  }

  public get quantidadeTotal(): number {
    return this._quantidadeTotal;
  }

  public set quantidadeTotal(valor: number) {
    this._quantidadeTotal = valor;
  }

  public get quantidadeDisponivel(): number {
    return this._quantidadeDisponivel;
  }

  public set quantidadeDisponivel(valor: number) {
    this._quantidadeDisponivel = valor;
  }

  public get autorId(): number {
    return this._autorId;
  }

  public set autorId(valor: number) {
    this._autorId = valor;
  }

  public get criadoEm(): Date | undefined {
    return this._criadoEm;
  }
}
