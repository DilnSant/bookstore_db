export interface ICliente {
  id?: number;
  nome: string;
  email: string;
  telefone: string;
  criadoEm?: Date;
}

/**
 * Representa um cliente cadastrado para realizar empréstimos.
 */
export class Cliente implements ICliente {
  private readonly _id?: number;
  private _nome: string;
  private _email: string;
  private _telefone: string;
  private readonly _criadoEm?: Date;

  constructor(dados: ICliente) {
    this._id = dados.id;
    this._nome = dados.nome;
    this._email = dados.email;
    this._telefone = dados.telefone;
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

  public get email(): string {
    return this._email;
  }

  public set email(valor: string) {
    this._email = valor;
  }

  public get telefone(): string {
    return this._telefone;
  }

  public set telefone(valor: string) {
    this._telefone = valor;
  }

  public get criadoEm(): Date | undefined {
    return this._criadoEm;
  }
}
