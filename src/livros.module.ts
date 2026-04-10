import { Module } from '@nestjs/common';
import { LivrosController } from './presentation/controller/livros.controller';
import { LivrosMemoryRepository } from './infrastructure/repository/livros.repository';
import { CreateLivroUseCase } from './application/use-case/create-livro.usecase';
import { ListLivrosUseCase } from './application/use-case/list-livros.usecase';
import { FindLivroUseCase } from './application/use-case/find-livros.usecase';
import { UpdateLivroUseCase } from './application/use-case/update-livro.usecase';
import { DeleteLivroUseCase } from './application/use-case/delete-livro.usecase';
@Module({
  controllers: [LivrosController],
  providers: [
    LivrosMemoryRepository,
    {
      provide: CreateLivroUseCase, 
      useFactory: (repository: LivrosMemoryRepository) => {
        return new CreateLivroUseCase(repository);
      },
      inject: [LivrosMemoryRepository],
    },
    {
      provide: ListLivrosUseCase, 
      useFactory: (repository: LivrosMemoryRepository) => {
        return new ListLivrosUseCase(repository);
      },
      inject: [LivrosMemoryRepository],
    },    
    {
      provide: FindLivroUseCase, 
      useFactory: (repository: LivrosMemoryRepository) => {
        return new FindLivroUseCase(repository);
      },
      inject: [LivrosMemoryRepository],
    },
    {
      provide: UpdateLivroUseCase, 
      useFactory: (repository: LivrosMemoryRepository) => {
        return new UpdateLivroUseCase(repository);
      },
      inject: [LivrosMemoryRepository],
    },
    {
      provide: DeleteLivroUseCase, 
      useFactory: (repository: LivrosMemoryRepository) => {
        return new DeleteLivroUseCase(repository);
      },
      inject: [LivrosMemoryRepository],
    },
    
  ],
})
export class LivrosModule {}
