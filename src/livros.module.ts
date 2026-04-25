import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livro } from './domain/entity/livro.entity';
import { Categoria } from './domain/entity/categoria.entity';
import { LivrosController } from './presentation/controller/livros.controller';
import { LivrosTypeOrmRepository } from './infrastructure/repository/livros.typeorm.repository';
import { CreateLivroUseCase } from './application/use-case/create-livro.usecase';
import { ListLivrosUseCase } from './application/use-case/list-livros.usecase';
import { FindLivroUseCase } from './application/use-case/find-livros.usecase';
import { UpdateLivroUseCase } from './application/use-case/update-livro.usecase';
import { DeleteLivroUseCase } from './application/use-case/delete-livro.usecase';
import { FindLivrosByCategoriaUseCase } from './application/use-case/find-livros-by-categoria.usecase';
import { CreateLivroComCategoriaUseCase } from './application/use-case/create-livro-com-categoria.usecase';

@Module({
  imports: [TypeOrmModule.forFeature([Livro, Categoria])],
  controllers: [LivrosController],
  providers: [
    LivrosTypeOrmRepository,
    {
      provide: CreateLivroUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new CreateLivroUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
    {
      provide: ListLivrosUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new ListLivrosUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
    {
      provide: FindLivroUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new FindLivroUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
    {
      provide: UpdateLivroUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new UpdateLivroUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
    {
      provide: DeleteLivroUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new DeleteLivroUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
    {
      provide: FindLivrosByCategoriaUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new FindLivrosByCategoriaUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
    {
      provide: CreateLivroComCategoriaUseCase,
      useFactory: (repo: LivrosTypeOrmRepository) => new CreateLivroComCategoriaUseCase(repo),
      inject: [LivrosTypeOrmRepository],
    },
  ],
})
export class LivrosModule {}

