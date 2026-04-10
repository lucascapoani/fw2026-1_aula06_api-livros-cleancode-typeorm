import { Livro } from "src/domain/entity/livro.entity";
import { LivrosRepository } from "src/domain/repository/livro.repository";

export class ListLivrosUseCase {
    constructor(private livrosRepository: LivrosRepository) { }
    async execute() {
        return await this.livrosRepository.findAll();
    }
}