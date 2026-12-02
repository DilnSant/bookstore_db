import {
  RelatorioClienteEmprestimoAtivo,
  RelatorioEmprestimosPorLivro,
  RelatorioLivroDisponivel,
  RelatorioLivroEmprestado,
  RelatorioLivrosPorAutor,
  RelatorioRepository,
} from '../repositories/RelatorioRepository';

export class RelatorioService {
  constructor(private readonly relatorioRepository = new RelatorioRepository()) {}

  public async livrosDisponiveis(): Promise<RelatorioLivroDisponivel[]> {
    return this.relatorioRepository.listarLivrosDisponiveis();
  }

  public async livrosEmprestados(): Promise<RelatorioLivroEmprestado[]> {
    return this.relatorioRepository.listarLivrosEmprestados();
  }

  public async livrosPorAutor(): Promise<RelatorioLivrosPorAutor[]> {
    return this.relatorioRepository.listarLivrosPorAutor();
  }

  public async emprestimosPorLivro(limite = 10): Promise<RelatorioEmprestimosPorLivro[]> {
    return this.relatorioRepository.listarEmprestimosPorLivro(limite);
  }

  public async clientesComEmprestimosAtivos(): Promise<RelatorioClienteEmprestimoAtivo[]> {
    return this.relatorioRepository.listarClientesComEmprestimosAtivos();
  }
}
