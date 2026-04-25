import { Categoria } from "src/domain/entity/categoria.entity";
import { Livro } from "src/domain/entity/livro.entity";
import { LivrosRepository } from "src/domain/repository/livro.repository";

export class UpdateLivroUseCase {
    constructor(private livrosRepository: LivrosRepository) { }

    async execute(id: number, nome: string, autor: string, categoriaId?: number) {
        const livro = new Livro();
        livro.nome = nome;
        livro.autor = autor;
        if (categoriaId) {
            const categoria = new Categoria();
            categoria.id = categoriaId;
            livro.categoria = categoria;
        }
        return await this.livrosRepository.update(id, livro);
    }

}
