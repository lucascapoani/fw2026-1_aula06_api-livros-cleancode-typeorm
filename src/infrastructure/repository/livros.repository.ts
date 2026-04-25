import { Injectable } from "@nestjs/common";
import { Livro } from "src/domain/entity/livro.entity";
import { LivrosRepository } from "src/domain/repository/livro.repository";
@Injectable()
export class LivrosMemoryRepository implements LivrosRepository {
    listaLivros: Livro[] = [];
    autoIncrementoId: number = 1;

  async create(livro: Livro): Promise<Livro> {
    let livroInserido = new Livro()
    livroInserido = {...livroInserido, ...livro}
    livroInserido.id = this.autoIncrementoId++;
    this.listaLivros.push(livroInserido);
    return livroInserido;
  }

  async findAll() {
    return this.listaLivros;
  }

  async findOne(id: number) {
    return this.listaLivros.find(livro => livro.id === id);
  }

  async update(id: number, livro: Livro) {
    const index = this.listaLivros.findIndex(livro => livro.id === id);
    if (index >= 0) {
      const livroAtualizado = { ...this.listaLivros[index], ...livro };
      this.listaLivros[index] = livroAtualizado;
      return livroAtualizado;
    }  
  }

  async delete(id: number) {
    const index = this.listaLivros.findIndex(livro => livro.id === id);
    if (index >= 0) {
      const livroRemovido = this.listaLivros.splice(index, 1)[0];
      return livroRemovido;
    }
  }

  async findByCategoriaName(nome: string): Promise<Livro[]> {
    return this.listaLivros.filter(
      livro => livro.categoria?.nome?.toLowerCase() === nome.toLowerCase()
    );
  }

  async createComCategoria(nome: string, autor: string, categoriaNome: string): Promise<Livro> {
    const livro = new Livro();
    livro.nome = nome;
    livro.autor = autor;
    livro.id = this.autoIncrementoId++;
    this.listaLivros.push(livro);
    return livro;
  }
}