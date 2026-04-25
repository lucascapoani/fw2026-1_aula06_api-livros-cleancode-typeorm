import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LivrosModule } from './livros.module';
import { Livro } from './domain/entity/livro.entity';
import { Categoria } from './domain/entity/categoria.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Livro, Categoria],
      synchronize: true,   // cria/atualiza tabelas automaticamente (dev only)
    }),
    LivrosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

