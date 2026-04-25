import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Categoria } from './categoria.entity';

@Entity()
export class Livro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  autor: string;

  @ManyToOne(() => Categoria, (categoria) => categoria.livros, {
    eager: true,
    nullable: true,
    onDelete: 'SET NULL',
  })
  categoria: Categoria;
}