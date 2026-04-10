import { LivrosRepository } from "src/domain/repository/livro.repository";

export class DeleteLivroUseCase {
    constructor(private livrosRepository: LivrosRepository) { }
    async execute(id: number) {
        return await this.livrosRepository.delete(id);
    }
}