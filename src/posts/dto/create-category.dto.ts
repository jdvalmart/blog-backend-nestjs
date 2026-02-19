import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @IsString()
  @ApiProperty({ description: 'The name of the category' })
  @IsNotEmpty()
  @MaxLength(255)
  name: string;
}
