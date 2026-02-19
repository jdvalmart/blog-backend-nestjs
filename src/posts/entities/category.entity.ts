import { Post } from './post.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity({
  name: 'categories',
})
export class Category {
  @ApiProperty({ description: 'The unique identifier of the category' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'The name of the category' })
  @Column({ type: 'varchar', length: 255, unique: true, name: 'name' })
  name: string;

  @ApiProperty({
    description: 'The description of the category',
    required: false,
  })
  @Column({ type: 'varchar', length: 800, name: 'description', nullable: true })
  description: string;

  @ApiProperty({
    description: 'The cover image URL of the category',
    required: false,
  })
  @Column({ type: 'varchar', length: 800, name: 'cover_image', nullable: true })
  coverImage: string;

  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updateAt: Date;

  @ManyToMany(() => Post, (post) => post.categories)
  posts: Post[];
}
