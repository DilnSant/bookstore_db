import { AutorService } from '../services/AutorService';
import {
  exibirCabecalho,
  exibirErro,
  exibirSucesso,
  lerInteiroPositivo,
  lerTextoObrigatorio,
} from '../utils/input';

export class AutorController {
  constructor(private readonly autorService = new AutorService()) {}

  public async cadastrar(): Promise<void> {
    try {
      exibirCabecalho('Cadastrar Autor');
      const nome = await lerTextoObrigatorio('Nome do autor: ', 'Nome do autor');
      const nacionalidade = await lerTextoObrigatorio('Nacionalidade: ', 'Nacionalidade');

      const autor = await this.autorService.cadastrar(nome, nacionalidade);
      exibirSucesso(`Autor "${autor.nome}" cadastrado com ID ${autor.id}.`);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async listar(): Promise<void> {
    try {
      exibirCabecalho('Lista de Autores');
      const autores = await this.autorService.listarTodos();
      if (autores.length === 0) {
        console.log('Nenhum autor cadastrado.');
        return;
      }

      console.table(
        autores.map((a) => ({
          ID: a.id,
          Nome: a.nome,
          Nacionalidade: a.nacionalidade,
        }))
      );
    } catch (error) {
      exibirErro(error);
    }
  }

  public async consultarPorId(): Promise<void> {
    try {
      exibirCabecalho('Consultar Autor por ID');
      const id = await lerInteiroPositivo('ID do autor: ', 'ID do autor');
      const autor = await this.autorService.buscarPorId(id);

      console.table([
        {
          ID: autor.id,
          Nome: autor.nome,
          Nacionalidade: autor.nacionalidade,
        },
      ]);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async atualizar(): Promise<void> {
    try {
      exibirCabecalho('Atualizar Autor');
      const id = await lerInteiroPositivo('ID do autor: ', 'ID do autor');
      const autorAtual = await this.autorService.buscarPorId(id);

      console.log(`Editando autor: ${autorAtual.nome} (${autorAtual.nacionalidade})`);
      const nome = await lerTextoObrigatorio('Novo nome: ', 'Nome do autor');
      const nacionalidade = await lerTextoObrigatorio('Nova nacionalidade: ', 'Nacionalidade');

      const atualizado = await this.autorService.atualizar(id, nome, nacionalidade);
      exibirSucesso(`Autor ID ${atualizado.id} atualizado para "${atualizado.nome}".`);
    } catch (error) {
      exibirErro(error);
    }
  }

  public async excluir(): Promise<void> {
    try {
      exibirCabecalho('Excluir Autor');
      const id = await lerInteiroPositivo('ID do autor: ', 'ID do autor');
      await this.autorService.excluir(id);
      exibirSucesso(`Autor ID ${id} excluído com sucesso.`);
    } catch (error) {
      exibirErro(error);
    }
  }
}
