import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsArray,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'The title of the post' })
  title: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'The content of the post', required: false })
  content?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'The cover image URL of the post',
    required: false,
  })
  coverImage?: string;

  @IsString()
  @IsOptional()
  summary?: string;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  @ApiProperty({
    description: 'The category IDs associated with the post',
    type: [Number],
    required: false,
  })
  categoryIds?: number[];
}
