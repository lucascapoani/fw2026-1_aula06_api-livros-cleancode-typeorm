import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { CreateLivroDto } from '../dto/create-livro.dto';
import { UpdateLivroDto } from '../dto/update-livro.dto';
import { CreateLivroComCategoriaDto } from '../dto/create-livro-com-categoria.dto';
import { CreateLivroUseCase } from 'src/application/use-case/create-livro.usecase';
import { FindLivroUseCase } from 'src/application/use-case/find-livros.usecase';
import { UpdateLivroUseCase } from 'src/application/use-case/update-livro.usecase';
import { ListLivrosUseCase } from 'src/application/use-case/list-livros.usecase';
import { DeleteLivroUseCase } from 'src/application/use-case/delete-livro.usecase';
import { FindLivrosByCategoriaUseCase } from 'src/application/use-case/find-livros-by-categoria.usecase';
import { CreateLivroComCategoriaUseCase } from 'src/application/use-case/create-livro-com-categoria.usecase';

@Controller('livros')
export class LivrosController {
  constructor(
    private readonly createLivro: CreateLivroUseCase,
    private readonly listLivros: ListLivrosUseCase,
    private readonly findLivro: FindLivroUseCase,
    private readonly updateLivro: UpdateLivroUseCase,
    private readonly deleteLivro: DeleteLivroUseCase,
    private readonly findLivrosByCategoria: FindLivrosByCategoriaUseCase,
    private readonly createLivroComCategoria: CreateLivroComCategoriaUseCase,
  ) {}

  /** Cria livro; categoriaId é opcional para vincular a uma categoria existente */
  @Post()
  create(@Body() dto: CreateLivroDto) {
    return this.createLivro.execute(dto.nome, dto.autor, dto.categoriaId);
  }

  /**
   * Cria livro + categoria em uma única transação.
   * Se a categoria já existir ela é reaproveitada; caso contrário é criada.
   */
  @Post('com-categoria')
  createComCategoria(@Body() dto: CreateLivroComCategoriaDto) {
    return this.createLivroComCategoria.execute(dto.nome, dto.autor, dto.categoriaNome);
  }

  @Get()
  findAll() {
    return this.listLivros.execute();
  }

  /** QueryBuilder: lista todos os livros de uma categoria pelo nome */
  @Get('categoria/:nome')
  findByCategoria(@Param('nome') nome: string) {
    return this.findLivrosByCategoria.execute(nome);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.findLivro.execute(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateLivroDto) {
    return this.updateLivro.execute(+id, dto.nome, dto.autor, dto.categoriaId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteLivro.execute(+id);
  }
}
