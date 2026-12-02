export interface IAutor {
  id?: number;
  nome: string;
  nacionalidade: string;
  criadoEm?: Date;
}

/**
 * Representa um autor cadastrado no sistema.
 */
export class Autor implements IAutor {
  private readonly _id?: number;
  private _nome: string;
  private _nacionalidade: string;
  private readonly _criadoEm?: Date;

  constructor(dados: IAutor) {
    this._id = dados.id;
    this._nome = dados.nome;
    this._nacionalidade = dados.nacionalidade;
    this._criadoEm = dados.criadoEm;
  }

  public get id(): number | undefined {
    return this._id;
  }

  public get nome(): string {
    return this._nome;
  }

  public set nome(valor: string) {
    this._nome = valor;
  }

  public get nacionalidade(): string {
    return this._nacionalidade;
  }

  public set nacionalidade(valor: string) {
    this._nacionalidade = valor;
  }

  public get criadoEm(): Date | undefined {
    return this._criadoEm;
  }
}
