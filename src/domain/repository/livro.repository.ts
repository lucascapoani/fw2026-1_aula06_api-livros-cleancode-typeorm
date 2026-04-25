import { Livro } from "../entity/livro.entity";

export interface LivrosRepository {
    create(livro: Livro): Promise<Livro>;
    findAll(): Promise<Livro[]>;
    findOne(id: number): Promise<Livro | undefined>;
    update(id: number, livro: Livro): Promise<Livro | undefined>;
    delete(id: number): Promise<Livro | undefined>;

    /** QueryBuilder: busca livros pelo nome da categoria (case-insensitive) */
    findByCategoriaName(nome: string): Promise<Livro[]>;

    /** Transaction: busca ou cria a categoria e cadastra o livro atomicamente */
    createComCategoria(nome: string, autor: string, categoriaNome: string): Promise<Livro>;
}