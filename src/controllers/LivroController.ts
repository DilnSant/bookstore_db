import { LivroService } from '../services/LivroService';
import {
  exibirCabecalho,
  exibirErro,
  exibirSucesso,
  lerInteiroNaoNegativo,
  lerInteiroPositivo,
  lerTextoObrigatorio,
} from '../utils/input';

export class LivroController {
  constructor(private readonly livroService = new LivroService()) {}

  public async cadastrar(): Promise<void> {
    try {
      exibirCabecalho('Cadastrar Livro');
      const titulo = await lerTextoObrigatorio('Título do livro: ', 'Título');
      const anoPublicacao = await lerInteiroPositivo('Ano de publicação: ', 'Ano de publicação');
      const quantidadeTotal = await lerInteiroNaoNegativo(
        'Quantidade total de exemplares: ',
        'Quantidade total'
      );
      const autorId = await lerInteiroPositivo('ID do autor: ', 'ID do autor');

      const livro = await this.livroService.cadastrar(
        titulo,
        anoPublicacao,
        quantidadeTotal,
        autorId
      );
      exibirSucesso(`Livro "${livro.titulo}" cadastrado com ID ${livro.id}.`);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async listar(): Promise<void> {
    try {
      exibirCabecalho('Lista de Livros');
      const livros = await this.livroService.listarTodos();
      if (livros.length === 0) {
        console.log('Nenhum livro cadastrado.');
        return;
      }

      console.table(
        livros.map((l) => ({
          ID: l.id,
          Título: l.titulo,
          Autor: l.autorNome,
          Ano: l.anoPublicacao,
          Disponível: l.quantidadeDisponivel,
          Total: l.quantidadeTotal,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async consultarPorId(): Promise<void> {
    try {
      exibirCabecalho('Consultar Livro por ID');
      const id = await lerInteiroPositivo('ID do livro: ', 'ID do livro');
      const livro = await this.livroService.buscarPorId(id);

      console.table([
        {
          ID: livro.id,
          Título: livro.titulo,
          Ano: livro.anoPublicacao,
          'ID Autor': livro.autorId,
          Disponível: livro.quantidadeDisponivel,
          Total: livro.quantidadeTotal,
        },
      ]);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async atualizar(): Promise<void> {
    try {
      exibirCabecalho('Atualizar Livro');
      const id = await lerInteiroPositivo('ID do livro: ', 'ID do livro');
      const livroAtual = await this.livroService.buscarPorId(id);

      console.log(
        `Editando livro: "${livroAtual.titulo}" (Ano: ${livroAtual.anoPublicacao}, Total: ${livroAtual.quantidadeTotal}, Disponível: ${livroAtual.quantidadeDisponivel})`
      );
      const titulo = await lerTextoObrigatorio('Novo título: ', 'Título');
      const anoPublicacao = await lerInteiroPositivo('Novo ano de publicação: ', 'Ano de publicação');
      const quantidadeTotal = await lerInteiroNaoNegativo(
        'Nova quantidade total: ',
        'Quantidade total'
      );
      const autorId = await lerInteiroPositivo('Novo ID do autor: ', 'ID do autor');

      const atualizado = await this.livroService.atualizar(
        id,
        titulo,
        anoPublicacao,
        quantidadeTotal,
        autorId
      );
      exibirSucesso(`Livro ID ${atualizado.id} atualizado com sucesso.`);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async excluir(): Promise<void> {
    try {
      exibirCabecalho('Excluir Livro');
      const id = await lerInteiroPositivo('ID do livro: ', 'ID do livro');
      await this.livroService.excluir(id);
      exibirSucesso(`Livro ID ${id} excluído com sucesso.`);
    } catch (error) {
      exibirErro(error);
    }
  }
}
