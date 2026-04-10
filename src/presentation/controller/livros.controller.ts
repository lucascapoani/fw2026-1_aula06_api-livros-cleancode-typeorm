import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { CreateLivroDto } from '../dto/create-livro.dto';
import { CreateLivroUseCase } from 'src/application/use-case/create-livro.usecase';
import { FindLivroUseCase } from 'src/application/use-case/find-livros.usecase';
import { UpdateLivroUseCase } from 'src/application/use-case/update-livro.usecase';
import { ListLivrosUseCase } from 'src/application/use-case/list-livros.usecase';
import { DeleteLivroUseCase } from 'src/application/use-case/delete-livro.usecase';
import { Livro } from 'src/domain/entity/livro.entity';
import { UpdateLivroDto } from '../dto/update-livro.dto';

@Controller('livros')
export class LivrosController {
  constructor(
    private readonly createLivro: CreateLivroUseCase,
    private readonly listLivros: ListLivrosUseCase,
    private readonly findLivro: FindLivroUseCase,
    private readonly updateLivro: UpdateLivroUseCase,
    private readonly deleteLivro: DeleteLivroUseCase,
  ) {}

  @Post()
  create(@Body() createLivroDto: CreateLivroDto) {
    return this.createLivro.execute(createLivroDto.nome, createLivroDto.autor);
  }

  @Get()
  findAll() {
    return this.listLivros.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.findLivro.execute(+id);
  }

  
  @Put(':id')
  update(@Param('id') id: string, @Body() updateLivroDto: UpdateLivroDto) {
    return this.updateLivro.execute(+id, updateLivroDto.nome, updateLivroDto.autor);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteLivro.execute(+id);
  }
}
