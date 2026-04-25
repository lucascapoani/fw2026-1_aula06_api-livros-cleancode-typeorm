import { LivrosRepository } from 'src/domain/repository/livro.repository';

export class FindLivrosByCategoriaUseCase {
  constructor(private livrosRepository: LivrosRepository) {}

  async execute(categoriaName: string) {
    return this.livrosRepository.findByCategoriaName(categoriaName);
  }
}
