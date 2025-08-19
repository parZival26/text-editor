import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFileDto } from './dto/create-file.dto';
import { UpdateFileDto } from './dto/update-file.dto';
import { PrismaService } from 'src/common/prisma.service';

@Injectable()
export class FilesService {
  constructor(private readonly prismaService: PrismaService) {}

  create(createFileDto: CreateFileDto, userId: string) {
    return this.prismaService.file.create({
      data: { ...createFileDto, userId },
    });
  }

  findAll(userId: string) {
    return this.prismaService.file.findMany({
      where: { userId },
      select: { id: true, name: true },
    });
  }

  async findOne(id: string, userId: string) {
    const file = await this.prismaService.file.findUnique({
      where: { id, userId },
    });

    if (!file) {
      throw new NotFoundException('File not found');
    }

    return file;
  }

  async update(id: string, updateFileDto: UpdateFileDto, userId: string) {
    const file = await this.prismaService.file.findUnique({
      where: { id, userId },
    });

    if (!file) {
      throw new NotFoundException('File not found');
    }

    return this.prismaService.file.update({
      where: { id },
      data: updateFileDto,
    });
  }
}
