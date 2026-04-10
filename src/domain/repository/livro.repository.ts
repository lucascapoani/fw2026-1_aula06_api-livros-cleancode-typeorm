import { Livro } from "../entity/livro.entity";

export interface LivrosRepository {
    create(livro: Livro): Promise<Livro>;
    findAll(): Promise<Livro[]>;
    findOne(id: number): Promise<Livro | undefined>;
    update(id: number, livro: Livro): Promise<Livro | undefined>;
    delete(id: number): Promise<Livro | undefined>;
}