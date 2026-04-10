import { Livro } from "src/domain/entity/livro.entity";
import { LivrosRepository } from "src/domain/repository/livro.repository";

export class UpdateLivroUseCase {
    constructor(private livrosRepository: LivrosRepository) { }

    async execute(id:number, nome: string, autor: string) {
        const livro = new Livro();
        livro.nome = nome;
        livro.autor = autor;
        return await this.livrosRepository.update(id, livro);
    }

}
