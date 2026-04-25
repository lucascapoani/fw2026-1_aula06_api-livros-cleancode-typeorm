import { LivrosRepository } from 'src/domain/repository/livro.repository';

export class CreateLivroComCategoriaUseCase {
  constructor(private livrosRepository: LivrosRepository) {}

  async execute(nome: string, autor: string, categoriaNome: string) {
    return this.livrosRepository.createComCategoria(nome, autor, categoriaNome);
  }
}
