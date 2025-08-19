import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFileDto {
  @ApiProperty({
    description: 'Name of the file',
    example: 'document.txt',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Content of the file',
    example: 'This is the file content.',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiPropertyOptional({
    description: 'ID of the user who owns the file',
    example: 'ckv123abc456def789ghi',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  userId?: string;
}
