import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Categoria } from 'src/domain/entity/categoria.entity';
import { Livro } from 'src/domain/entity/livro.entity';
import { LivrosRepository } from 'src/domain/repository/livro.repository';

@Injectable()
export class LivrosTypeOrmRepository implements LivrosRepository {
  constructor(
    @InjectRepository(Livro)
    private readonly livroRepo: Repository<Livro>,

    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,

    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(livro: Livro): Promise<Livro> {
    return this.livroRepo.save(livro);
  }

  async findAll(): Promise<Livro[]> {
    return this.livroRepo.find();
  }

  async findOne(id: number): Promise<Livro | undefined> {
    return (await this.livroRepo.findOne({ where: { id } })) ?? undefined;
  }

  async update(id: number, livro: Livro): Promise<Livro | undefined> {
    const existing = await this.findOne(id);
    if (!existing) return undefined;
    const merged = this.livroRepo.merge(existing, livro);
    return this.livroRepo.save(merged);
  }

  async delete(id: number): Promise<Livro | undefined> {
    const livro = await this.findOne(id);
    if (!livro) return undefined;
    await this.livroRepo.delete(id);
    return livro;
  }

  async findByCategoriaName(nome: string): Promise<Livro[]> {
    return this.livroRepo
      .createQueryBuilder('livro')
      .innerJoinAndSelect('livro.categoria', 'categoria')
      .where('LOWER(categoria.nome) = LOWER(:nome)', { nome })
      .orderBy('livro.nome', 'ASC')
      .getMany();
  }

  async createComCategoria(
    nome: string,
    autor: string,
    categoriaNome: string,
  ): Promise<Livro> {
    return this.dataSource.transaction(async (manager) => {
      let categoria = await manager.findOne(Categoria, {
        where: { nome: categoriaNome },
      });

      if (!categoria) {
        categoria = manager.create(Categoria, { nome: categoriaNome });
        categoria = await manager.save(categoria);
      }

      const livro = manager.create(Livro, { nome, autor, categoria });
      return manager.save(livro);
    });
  }
}
