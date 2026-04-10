import { LivrosRepository } from "src/domain/repository/livro.repository";

export class FindLivroUseCase {
    constructor(private livrosRepository: LivrosRepository) { }
    async execute(id: number) {
        return await this.livrosRepository.findOne(id);
    }
}
